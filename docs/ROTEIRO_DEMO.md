# Roteiro de demonstração e homologação

1. Iniciar MySQL pelo XAMPP e importar `docs/schema.sql`.
2. Importar `docs/seed.sql`.
3. Criar `.env` a partir de `.env.example` e definir `JWT_SECRET`.
4. Definir `ADMIN_PASSWORD` (mínimo 10 caracteres), `ADMIN_EMAIL` e `ADMIN_NAME` no `.env`.
5. Executar `npm install` e `npm run seed:admin`.
6. Iniciar a API com `npm start` e conferir `GET /api/health`.
7. Servir `src/views/` com Live Server (porta permitida em `CORS_ORIGIN`).
8. Entrar em `login.html`, abrir o dashboard e conferir indicadores.
9. Abrir uma OS com IDs de cliente/equipamento existentes.
10. Atualizar status até CONCLUIDA; conferir no banco e testar logout.
11. Executar `npm test` e registrar os resultados reais.

## Credenciais de demonstração
A senha não é fixa nem está no repositório. O administrador é criado localmente por `npm run seed:admin` com as variáveis `ADMIN_EMAIL` e `ADMIN_PASSWORD` definidas no `.env`.
