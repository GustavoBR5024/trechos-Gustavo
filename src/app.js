const express = require('express');
const cors = require('cors');
const criarRotas = require('./routes');

function criarApp({ pool }) {
  const app = express();
  const origem = process.env.CORS_ORIGIN || 'http://127.0.0.1:5500';

  app.use(cors({ origin: origem.split(',').map(item => item.trim()), methods: ['GET', 'POST', 'PUT', 'DELETE'], allowedHeaders: ['Content-Type', 'Authorization'] }));
  app.use(express.json({ limit: '1mb' }));
  app.get('/api/health', (_req, res) => res.status(200).json({ sucesso: true, dados: { status: 'ok' }, mensagem: 'TechOS operacional' }));
  app.use('/api', criarRotas({ pool }));
  app.use((req, res) => res.status(404).json({ sucesso: false, dados: null, mensagem: `Rota não encontrada: ${req.method} ${req.path}` }));
  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(err.status || 500).json({ sucesso: false, dados: null, mensagem: err.status ? err.message : 'Erro interno do servidor' });
  });
  return app;
}
module.exports = { criarApp };
