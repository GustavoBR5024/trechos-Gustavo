require('dotenv').config();
const { criarPool } = require('./src/config/database');
const { criarApp } = require('./src/app');

const app = criarApp({ pool: criarPool() });
const porta = Number(process.env.APP_PORT || 3000);

app.listen(porta, () => {
  console.log(`TechOS API disponível em http://localhost:${porta}`);
});
