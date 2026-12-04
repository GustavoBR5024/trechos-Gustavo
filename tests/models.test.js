const test = require('node:test');
const assert = require('node:assert/strict');
const Usuario = require('../src/models/Usuario');
const Equipamento = require('../src/models/Equipamento');
const OrdemServico = require('../src/models/OrdemServico');
const Tecnico = require('../src/models/Tecnico');
const Atendente = require('../src/models/Atendente');
const Factory = require('../src/patterns/OrdemServicoFactory');
const DatabaseSingleton = require('../src/patterns/DatabaseSingleton');

test('Encontro 14: instancia as três entidades centrais', () => {
  assert.equal(new Usuario({ nome: 'Ana', email: 'ana@teste.com', senhaHash: 'hash' }).nome, 'Ana');
  assert.equal(new Equipamento({ clienteId: 1, modelo: 'Notebook' }).modelo, 'Notebook');
  assert.equal(new OrdemServico({ clienteId: 1, equipamentoId: 1, descricaoDefeito: 'Não liga' }).status, 'ABERTA');
});
test('Encontro 15: valida e-mail e status', () => {
  assert.throws(() => new Usuario({ nome: 'Ana', email: 'invalido', senhaHash: 'x' }), /E-mail inválido/);
  assert.throws(() => new OrdemServico({ clienteId: 1, equipamentoId: 1, descricaoDefeito: 'Falha', status: 'PENDENTE' }), /Status/);
});
test('Encontro 16: herança e polimorfismo definem permissões', () => {
  const tecnico = new Tecnico({ nome: 'T', email: 't@x.com', senhaHash: 'hash' }, 'Redes');
  const atendente = new Atendente({ nome: 'A', email: 'a@x.com', senhaHash: 'hash' });
  assert.ok(tecnico instanceof Usuario);
  assert.ok(atendente.obterPermissoes().includes('CRIAR_OS'));
  assert.ok(tecnico.obterPermissoes().includes('FINALIZAR_OS'));
});
test('Encontro 17: Factory cria OS com status inicial', () => {
  assert.equal(Factory.criar({ clienteId: 1, equipamentoId: 1, descricaoDefeito: 'Tela quebrada' }).status, 'ABERTA');
});
test('Encontro 17: Singleton retorna mesma instância', () => {
  const a = DatabaseSingleton.obterInstancia();
  const b = DatabaseSingleton.obterInstancia();
  assert.equal(a, b);
});
