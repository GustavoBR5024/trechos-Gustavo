const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
function criarAuthController(pool) {
  return {
    async login(req, res, next) {
      try {
        const { email, senha } = req.body || {};
        if (!email || !senha) return res.status(400).json({ sucesso: false, dados: null, mensagem: 'Informe e-mail e senha.' });
        const [rows] = await pool.execute('SELECT id, nome, email, senha_hash AS senhaHash, perfil FROM usuarios WHERE email = ?', [String(email).toLowerCase()]);
        const usuario = rows[0];
        if (!usuario || !(await bcrypt.compare(senha, usuario.senhaHash))) {
          return res.status(401).json({ sucesso: false, dados: null, mensagem: 'Credenciais inválidas.' });
        }
        const token = jwt.sign({ id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil },
          process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
        return res.status(200).json({ sucesso: true, dados: { token, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil } }, mensagem: 'Login realizado.' });
      } catch (erro) { next(erro); }
    }
  };
}
module.exports = { criarAuthController };
