function criarOrdemServicoRepository(pool) {
  return {
    async listar() {
      const [rows] = await pool.execute(
        `SELECT os.id, os.cliente_id AS clienteId, c.nome AS cliente,
                os.equipamento_id AS equipamentoId, e.modelo AS equipamento,
                os.tecnico_id AS tecnicoId, os.descricao_defeito AS descricaoDefeito,
                os.status, os.valor_servico AS valorServico, os.criado_em AS criadoEm
         FROM ordens_servico os
         JOIN clientes c ON c.id = os.cliente_id
         JOIN equipamentos e ON e.id = os.equipamento_id
         ORDER BY os.criado_em DESC`
      );
      return rows;
    },
    async buscarPorId(id) {
      const [rows] = await pool.execute('SELECT * FROM ordens_servico WHERE id = ?', [id]);
      return rows[0] || null;
    },
    async criar(dados) {
      const [result] = await pool.execute(
        `INSERT INTO ordens_servico (cliente_id, equipamento_id, tecnico_id, descricao_defeito, status, valor_servico)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [dados.clienteId, dados.equipamentoId, dados.tecnicoId, dados.descricaoDefeito, dados.status, dados.valorServico]
      );
      return this.buscarPorId(result.insertId);
    },
    async atualizar(id, dados) {
      const [result] = await pool.execute(
        'UPDATE ordens_servico SET status = ?, valor_servico = ? WHERE id = ?',
        [dados.status, dados.valorServico, id]
      );
      return result.affectedRows ? this.buscarPorId(id) : null;
    },
    async remover(id) {
      const [result] = await pool.execute('DELETE FROM ordens_servico WHERE id = ?', [id]);
      return result.affectedRows > 0;
    }
  };
}
module.exports = { criarOrdemServicoRepository };
