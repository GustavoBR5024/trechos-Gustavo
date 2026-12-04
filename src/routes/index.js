const express = require('express');
const { criarAuthController } = require('../controllers/authController');
const { criarOrdemServicoController } = require('../controllers/ordemServicoController');
const { criarCadastroController } = require('../controllers/cadastroController');
const { criarAuthMiddleware } = require('../middlewares/authMiddleware');
function criarRotas({ pool }) {
  const router = express.Router();
  const auth = criarAuthController(pool);
  const os = criarOrdemServicoController(pool);
  const cadastro = criarCadastroController(pool);
  const proteger = criarAuthMiddleware();
  router.post('/login', auth.login);
  router.get('/clientes', proteger, cadastro.listarClientes);
  router.post('/clientes', proteger, cadastro.criarCliente);
  router.get('/equipamentos', proteger, cadastro.listarEquipamentos);
  router.post('/equipamentos', proteger, cadastro.criarEquipamento);
  router.get('/os', proteger, os.listar);
  router.post('/os', proteger, os.criar);
  router.put('/os/:id', proteger, os.atualizar);
  router.delete('/os/:id', proteger, os.remover);
  return router;
}
module.exports = criarRotas;
