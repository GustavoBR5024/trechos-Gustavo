# TechOS — Gestão de Ordens de Serviço

**Estudante:** Gustavo  
**Instituição:** SENAI Belo Jardim — Técnico em Desenvolvimento de Sistemas  
**Docente:** Ryan Oliveira  
**Projeto:** TechOS — Gestão de Ordens de Serviço da TechServices

## Visão geral
Sistema web para autenticação de usuários e gestão de Ordens de Serviço, com frontend HTML/CSS/JavaScript, API REST Node.js/Express e persistência MySQL.

## Stack
- Node.js 20+
- Express
- MySQL 8 / XAMPP
- HTML5, CSS3 e JavaScript ES Modules
- JWT e bcryptjs
- Testes nativos Node.js + Supertest

## Arquitetura
Navegador (HTML/CSS/JS) ⇄ HTTP/JSON ⇄ API Express ⇄ MySQL. Consulte `docs/arquitetura-techos.png`.

## Estrutura
```text
TechOS/
├── .github/workflows/ci.yml
├── database/migrations/
├── docs/                 # requisitos, diagramas, SQL, OpenAPI e relatórios
├── scripts/              # criação segura do usuário administrador
├── src/
│   ├── config/ models/ patterns/ repositories/
│   ├── controllers/ middlewares/ routes/ services/
│   └── views/            # login, dashboard, cadastro e módulos JS
├── tests/
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Instalação local
1. Instale Node.js 20+ e XAMPP com MySQL.
2. Inicie o MySQL pelo painel do XAMPP.
3. No MySQL Workbench ou phpMyAdmin, execute `docs/schema.sql` e depois `docs/seed.sql`.
4. Copie `.env.example` para `.env` e preencha os valores locais. Defina um `JWT_SECRET` aleatório e forte.
5. No terminal, na raiz do projeto:
   ```bash
   npm install
   ```
6. No `.env`, defina `ADMIN_EMAIL`, `ADMIN_NAME` e `ADMIN_PASSWORD` (mínimo 10 caracteres).
7. Crie/atualize o administrador:
   ```bash
   npm run seed:admin
   ```
8. Inicie a API:
   ```bash
   npm start
   ```
9. Abra `src/views/login.html` usando Live Server. Configure `CORS_ORIGIN` para a origem do Live Server e reinicie a API.

## Testes
```bash
npm test
npm run test:coverage
```

## Endpoints
| Método | Endpoint | Autenticação | Finalidade |
|---|---|---|---|
| GET | `/api/health` | Não | Verificar API |
| POST | `/api/login` | Não | Autenticar e receber JWT |
| GET | `/api/clientes` | Bearer JWT | Listar clientes |
| POST | `/api/clientes` | Bearer JWT | Cadastrar cliente |
| GET | `/api/equipamentos` | Bearer JWT | Listar equipamentos |
| POST | `/api/equipamentos` | Bearer JWT | Cadastrar equipamento |
| GET | `/api/os` | Bearer JWT | Listar OS |
| POST | `/api/os` | Bearer JWT | Criar OS |
| PUT | `/api/os/:id` | Bearer JWT | Atualizar status/valor |
| DELETE | `/api/os/:id` | Bearer JWT | Excluir OS |

Envelope de resposta: `{ sucesso, dados, mensagem }` (exceto resposta 204 sem corpo).

## Segurança
- Senhas são armazenadas com bcrypt (custo 10).
- Rotas de OS exigem JWT (expiração padrão de 8 horas).
- SQL usa placeholders/prepared statements.
- `.env` está no `.gitignore`; nunca publique credenciais.

## Acesso de demonstração
O script `npm run seed:admin` cria o usuário com os valores `ADMIN_EMAIL` e `ADMIN_PASSWORD` definidos no `.env`. Não existe senha padrão embutida no projeto.

## Documentação
Consulte `docs/README.md` para o índice. A matriz completa dos 40 encontros está em `docs/MATRIZ_ENTREGAS_40_ENCONTROS.md`. 

## GitHub e entrega acadêmica
Repositório previsto: https://github.com/GustavoBR5024/techos-Gustavo

A criação de commits, Issues, Project Kanban, Milestones, Pull Requests, Releases, URL de deploy e postagem no Google Classroom precisa ser realizada e conferida na conta do estudante. Não declare esses itens como concluídos antes de existirem no GitHub/serviço correspondente.
