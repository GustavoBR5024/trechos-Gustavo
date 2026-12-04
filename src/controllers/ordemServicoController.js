const OrdemServicoFactory = require('../patterns/OrdemServicoFactory');
const { criarOrdemServicoRepository } = require('../repositories/ordemServicoRepository');
function criarOrdemServicoController(pool) {
  const repo = criarOrdemServicoRepository(pool);
  return {
    async listar(_req, res, next) {
      try { const dados = await repo.listar(); return res.status(200).json({ sucesso: true, dados, mensagem: 'Ordens listadas.' }); }
      catch (e) { next(e); }
    },
    async criar(req, res, next) {
      try {
        const os = OrdemServicoFactory.criar(req.body || {});
        const criada = await repo.criar(os);
        return res.status(201).json({ sucesso: true, dados: criada, mensagem: 'Ordem de Serviço criada.' });
      } catch (e) {
        if (e.message && /inválido|obrigatória|obrigatório/.test(e.message)) return res.status(400).json({ sucesso: false, dados: null, mensagem: e.message });
        next(e);
      }
    },
    async atualizar(req, res, next) {
      try {
        const { status, valorServico = 0 } = req.body || {};
        if (!['ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA'].includes(status)) return res.status(400).json({ sucesso: false, dados: null, mensagem: 'Status inválido.' });
        const conn = await pool.getConnection();
        try {
          await conn.beginTransaction();
          const [result] = await conn.execute('UPDATE ordens_servico SET status = ?, valor_servico = ? WHERE id = ?', [status, valorServico, req.params.id]);
          if (!result.affectedRows) { await conn.rollback(); return res.status(404).json({ sucesso: false, dados: null, mensagem: 'Ordem não encontrada.' }); }
          await conn.commit();
        } catch (erro) { await conn.rollback(); throw erro; }
        finally { conn.release(); }
        const atualizada = await repo.buscarPorId(req.params.id);
        return res.status(200).json({ sucesso: true, dados: atualizada, mensagem: 'Ordem atualizada.' });
      } catch (e) { next(e); }
    },
    async remover(req, res, next) {
      try {
        const removida = await repo.remover(req.params.id);
        if (!removida) return res.status(404).json({ sucesso: false, dados: null, mensagem: 'Ordem não encontrada.' });
        return res.status(204).send();
      } catch (e) { next(e); }
    }
  };
}
module.exports = { criarOrdemServicoController };
