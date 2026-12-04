function criarCadastroController(pool) {
  return {
    async listarClientes(_req, res, next) {
      try { const [dados] = await pool.execute('SELECT id, nome, telefone FROM clientes ORDER BY nome'); return res.status(200).json({ sucesso: true, dados, mensagem: 'Clientes listados.' }); }
      catch (e) { next(e); }
    },
    async criarCliente(req, res, next) {
      try {
        const { nome, telefone } = req.body || {};
        if (!nome || !telefone) return res.status(400).json({ sucesso: false, dados: null, mensagem: 'Nome e telefone são obrigatórios.' });
        const [result] = await pool.execute('INSERT INTO clientes (nome, telefone) VALUES (?, ?)', [String(nome).trim(), String(telefone).trim()]);
        return res.status(201).json({ sucesso: true, dados: { id: result.insertId, nome, telefone }, mensagem: 'Cliente cadastrado.' });
      } catch (e) { next(e); }
    },
    async listarEquipamentos(_req, res, next) {
      try {
        const [dados] = await pool.execute('SELECT e.id, e.cliente_id AS clienteId, e.modelo, e.numero_serie AS numeroSerie, c.nome AS cliente FROM equipamentos e JOIN clientes c ON c.id = e.cliente_id ORDER BY e.id DESC');
        return res.status(200).json({ sucesso: true, dados, mensagem: 'Equipamentos listados.' });
      } catch (e) { next(e); }
    },
    async criarEquipamento(req, res, next) {
      try {
        const { clienteId, modelo, numeroSerie = null } = req.body || {};
        if (!Number.isInteger(Number(clienteId)) || Number(clienteId) < 1 || !modelo) return res.status(400).json({ sucesso: false, dados: null, mensagem: 'Cliente e modelo são obrigatórios.' });
        const [result] = await pool.execute('INSERT INTO equipamentos (cliente_id, modelo, numero_serie) VALUES (?, ?, ?)', [Number(clienteId), String(modelo).trim(), numeroSerie]);
        return res.status(201).json({ sucesso: true, dados: { id: result.insertId, clienteId: Number(clienteId), modelo, numeroSerie }, mensagem: 'Equipamento cadastrado.' });
      } catch (e) { next(e); }
    }
  };
}
module.exports = { criarCadastroController };
