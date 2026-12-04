# Matriz de Entregas — 40 Encontros TechOS

Esta matriz segue a sequência e os critérios do Guia Prático do Estudante (22 páginas). **Preparar um arquivo não equivale a concluir uma atividade externa**: itens que exigem GitHub, Figma, Lighthouse, nuvem ou Classroom permanecem pendentes até serem executados e verificados.

| Encontro | Tema | Artefato preparado nesta pasta | Validação/ação que ainda depende do ambiente do estudante |
|---:|---|---|---|
| 01 | Ambiente, arquitetura inicial e repositório | README.md, .gitignore, package.json, src/, docs/ | Publicar primeiro commit e validar perfil/ambiente no GitHub. |
| 02 | Arquitetura cliente-servidor em três camadas | docs/arquitetura-techos.png e seção Arquitetura no README | Exportar/validar diagrama no Draw.io e registrar commit. |
| 03 | Oito RNFs ISO 25010 | docs/RNF.md | Revisar métricas com docente e publicar no GitHub. |
| 04 | Kanban com cinco colunas e WIP 2 | docs/KANBAN.md | Criar GitHub Project, 10+ cards e mover Encontros 01–04 para Done. |
| 05 | Seis User Stories INVEST + BDD | docs/USER_STORIES.md e template de Issue | Criar seis Issues reais e vinculá-las ao Project. |
| 06 | Planning Poker e cronograma | docs/ESTIMATIVAS.md | Confirmar estimativas e cronograma no quadro. |
| 07 | Milestones e Labels | docs/MILESTONES_LABELS.md | Criar quatro Milestones e labels no GitHub e associar Issues. |
| 08 | Developer Charter e Daily Log | docs/DEV_CHARTER.md | Atualizar Daily Log com o progresso real. |
| 09 | Comparação e escolha da stack | docs/STACK_TECNOLOGICA.md; Node.js/Express/MySQL | Validar decisão com docente e manter README atualizado. |
| 10 | Dossiê e Release v1.0-concepcao | docs/Dossie_Bloco1.md e PDF | Fechar Sprint 1 e publicar Release v1.0-concepcao. |
| 11 | Gitignore e Conventional Commits | /.gitignore e package.json | Conferir pelo menos cinco commits reais no histórico. |
| 12 | Branching e Pull Request | estrutura de código preparada para feature branches | Criar branch feature/*, abrir PR e fazer merge. |
| 13 | Variáveis de ambiente | /.env.example e instruções no README | Criar .env local, confirmar que está ignorado e nunca o publicar. |
| 14 | POO: Usuario, Equipamento e OrdemServico | src/models/ e tests/models.test.js | Executar testes e registrar evidência de instanciação. |
| 15 | Encapsulamento e validação | Usuario com #senhaHash; validações nos modelos | Executar testes e registrar commit refactor. |
| 16 | Herança e polimorfismo | src/models/Tecnico.js e Atendente.js | Executar testes de permissões. |
| 17 | Singleton e Factory | src/patterns/DatabaseSingleton.js e OrdemServicoFactory.js | Validar instância única e criação por Factory. |
| 18 | Arquitetura MVC | src/models, controllers, routes, repositories, views | Revisar separação e publicar estrutura no repositório. |
| 19 | Dependências e rastreabilidade | package.json e testes; dependências NPM | Instalar dependências e vincular commits a Issues reais. |
| 20 | Code Review e Release v2.0 | docs/RELATORIO_CODE_REVIEW.md | Concluir revisão, milestone e Release v2.0-estrutura. |
| 21 | UI/UX: quatro telas essenciais | src/views/login.html, dashboard.html, nova-os.html e prototipo/ | Criar protótipo navegável público no Figma/Penpot e inserir URL real. |
| 22 | HTML semântico, CSS responsivo e acessibilidade | src/views/ e src/views/css/style.css | Testar viewport 375px e teclado em navegadores. |
| 23 | Máscaras, ícones e feedback | src/views/cadastros.html e src/views/js/cadastros.js usam IMask (telefone) e SweetAlert2 (feedback), com fallback acessível | Completar máscara de telefone/documento se esses campos forem incluídos. |
| 24 | Componentização e ES Modules | src/views/js/components/ e services/ | Validar importações no navegador. |
| 25 | API REST CRUD de OS | src/routes, controllers, repositories e Postman | Executar GET/POST/PUT/DELETE e validar status HTTP. |
| 26 | Fetch, async/await e integração | src/views/js/services/api.js e telas | Executar ponta a ponta com API e MySQL locais. |
| 27 | JWT, hash e rotas privadas | authController.js, authMiddleware.js e bcrypt | Testar login, token e bloqueio 401. |
| 28 | Testes automatizados | tests/ e scripts npm | Executar npm test e guardar resultado de execução. |
| 29 | CORS e envelope JSON | src/app.js e respostas {sucesso,dados,mensagem} | Testar frontend em porta distinta e origem configurada. |
| 30 | Validação integrada e Release v3.0 | docs/ROTEIRO_DEMO.md e aplicação integrada | Executar E2E real e publicar Release v3.0-integracao. |
| 31 | DER e banco relacional | docs/schema.sql e docs/der-techos.png | Executar schema no MySQL Workbench/XAMPP e validar FKs. |
| 32 | PDO/ORM, prepared statements e migrations | src/repositories/ e database/migrations/ | Executar CRUD com MySQL e auditar todas as queries. |
| 33 | Transações ACID e índices | controller de atualização e índices em docs/schema.sql | Testar COMMIT/ROLLBACK com dados locais. |
| 34 | Carga e cobertura | docs/RELATORIO_QUALIDADE.md; npm run test:coverage | Executar carga real, preencher métricas e corrigir gargalos. |
| 35 | Lighthouse e acessibilidade | src/views/ com lang, viewport e labels | Executar Lighthouse, atingir nota >=85 e salvar docs/lighthouse-score.png. |
| 36 | GitHub Actions CI | .github/workflows/ci.yml | Enviar para GitHub e confirmar execução verde real em Actions. |
| 37 | Deploy e HTTPS | configuração por variáveis de ambiente pronta | Criar serviço/banco na nuvem, configurar segredos e inserir URL real. |
| 38 | OpenAPI, Swagger e manual | docs/openapi.yaml e README.md | Validar YAML/endpoints e disponibilizar /api-docs se necessário. |
| 39 | Seed e homologação | docs/seed.sql e docs/ROTEIRO_DEMO.md | Executar seed, testar todos os fluxos e documentar credenciais de teste locais. |
| 40 | Entrega final e Release v4.0 | estrutura final e checklist em README | Executar auditoria, publicar Release v4.0-final e enviar links no Classroom. |

## Situação honesta desta entrega

- **Arquivos locais:** estruturados e incluídos no pacote.
- **Execução real com Node.js/MySQL:** precisa ser feita no computador com as dependências e banco configurados.
- **GitHub remoto:** não foram criados commits, Issues, Projects, Milestones, PRs ou Releases nesta execução.
- **Figma/Penpot, Lighthouse e deploy:** dependem das contas/ambientes externos do estudante; não há URL pública ou pontuação inventada.
- **Classroom:** o envio do link final é feito pelo estudante.