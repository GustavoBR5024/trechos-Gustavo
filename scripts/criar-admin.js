require('dotenv').config();
const bcrypt = require('bcryptjs');
const { criarPool } = require('../src/config/database');
(async () => {
  const pool = criarPool();
  try {
    const senha = process.env.ADMIN_PASSWORD;
    if (!senha || senha.length < 10) throw new Error('Defina ADMIN_PASSWORD no .env com pelo menos 10 caracteres.');
    const nome = process.env.ADMIN_NAME || 'Administrador TechOS';
    const email = (process.env.ADMIN_EMAIL || 'admin@techos.local').toLowerCase();
    const hash = await bcrypt.hash(senha, 10);
    await pool.execute(
      `INSERT INTO usuarios (nome, email, senha_hash, perfil) VALUES (?, ?, ?, 'ADMIN')
       ON DUPLICATE KEY UPDATE nome = VALUES(nome), senha_hash = VALUES(senha_hash), perfil = 'ADMIN'`,
      [nome, email, hash]
    );
    console.log(`Administrador preparado: ${email}`);
  } catch (e) { console.error(e.message); process.exitCode = 1; }
  finally { await pool.end(); }
})();
