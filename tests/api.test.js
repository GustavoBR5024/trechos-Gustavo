const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
process.env.JWT_SECRET = 'chave-de-teste-com-tamanho-suficiente';
const { criarApp } = require('../src/app');

function poolFalso() {
  const hash = bcrypt.hashSync('SenhaForte123!', 10);
  const registros = [];
  let proximoId = 1;
  return {
    registros,
    async execute(sql, params = []) {
      if (sql.includes('FROM usuarios')) return [[{ id: 1, nome: 'Admin', email: 'admin@teste.com', senhaHash: hash, perfil: 'ADMIN' }]];
      if (sql.includes('INSERT INTO ordens_servico')) {
        const [clienteId, equipamentoId, tecnicoId, descricaoDefeito, status, valorServico] = params;
        const item = { id: proximoId++, cliente_id: clienteId, equipamento_id: equipamentoId, tecnico_id: tecnicoId, descricao_defeito: descricaoDefeito, status, valor_servico: valorServico };
        registros.push(item); return [{ insertId: item.id }];
      }
      if (sql.includes('SELECT * FROM ordens_servico WHERE id')) return [[registros.find(x => x.id === Number(params[0]))].filter(Boolean)];
      if (sql.includes('SELECT os.id')) return [registros];
      if (sql.includes('DELETE FROM ordens_servico')) {
        const idx = registros.findIndex(x => x.id === Number(params[0]));
        if (idx < 0) return [{ affectedRows: 0 }];
        registros.splice(idx, 1); return [{ affectedRows: 1 }];
      }
      return [{ affectedRows: 1 }];
    },
    async getConnection() {
      return {
        async beginTransaction() {}, async commit() {}, async rollback() {}, release() {},
        async execute(sql, params) {
          const item = registros.find(x => x.id === Number(params[2]));
          if (!item) return [{ affectedRows: 0 }];
          item.status = params[0]; item.valor_servico = params[1];
          return [{ affectedRows: 1 }];
        }
      };
    }
  };
}
test('Encontro 27: login válido retorna JWT (200)', async () => {
  const app = criarApp({ pool: poolFalso() });
  const res = await request(app).post('/api/login').send({ email: 'admin@teste.com', senha: 'SenhaForte123!' });
  assert.equal(res.status, 200);
  assert.ok(res.body.dados.token);
});
test('Encontro 27: login inválido retorna 401', async () => {
  const app = criarApp({ pool: poolFalso() });
  const res = await request(app).post('/api/login').send({ email: 'admin@teste.com', senha: 'errada' });
  assert.equal(res.status, 401);
});
test('Encontro 27: rota privada bloqueia requisição sem token (401)', async () => {
  const app = criarApp({ pool: poolFalso() });
  const res = await request(app).get('/api/os');
  assert.equal(res.status, 401);
});
test('Encontro 25: criação autenticada retorna 201 e listagem retorna 200', async () => {
  const pool = poolFalso(); const app = criarApp({ pool });
  const token = jwt.sign({ id: 1 }, process.env.JWT_SECRET);
  const criado = await request(app).post('/api/os').set('Authorization', `Bearer ${token}`)
    .send({ clienteId: 1, equipamentoId: 1, descricaoDefeito: 'Equipamento não liga' });
  assert.equal(criado.status, 201);
  const lista = await request(app).get('/api/os').set('Authorization', `Bearer ${token}`);
  assert.equal(lista.status, 200);
  assert.equal(lista.body.dados.length, 1);
});
test('Encontro 25: dados inválidos retornam 400', async () => {
  const app = criarApp({ pool: poolFalso() });
  const token = jwt.sign({ id: 1 }, process.env.JWT_SECRET);
  const res = await request(app).post('/api/os').set('Authorization', `Bearer ${token}`).send({});
  assert.equal(res.status, 400);
});
