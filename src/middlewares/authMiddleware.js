const jwt = require('jsonwebtoken');
function criarAuthMiddleware(secret = process.env.JWT_SECRET) {
  return (req, res, next) => {
    const cabecalho = req.headers.authorization || '';
    const [tipo, token] = cabecalho.split(' ');
    if (tipo !== 'Bearer' || !token) return res.status(401).json({ sucesso: false, dados: null, mensagem: 'Token não fornecido' });
    try { req.usuario = jwt.verify(token, secret); return next(); }
    catch (_erro) { return res.status(401).json({ sucesso: false, dados: null, mensagem: 'Token inválido ou expirado' }); }
  };
}
module.exports = { criarAuthMiddleware };
