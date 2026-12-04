# Estimativas do backlog — Planning Poker

Escala Fibonacci utilizada: **1, 2, 3, 5, 8, 13** pontos.

| US | História | Pontos | Sprint | Justificativa |
|---|---|---:|---|---|
| US01 | Login e autenticação | 8 | Sprint 3 | Hash de senha, JWT, validações e proteção de rotas. |
| US02 | Cadastro e consulta de clientes | 3 | Sprint 2/4 | CRUD simples com validação e persistência. |
| US03 | Cadastro de equipamentos | 3 | Sprint 2/4 | Relação com cliente e validação de número de série. |
| US04 | Abertura de Ordem de Serviço | 5 | Sprint 3/4 | Formulário, regras de negócio, API e relacionamentos. |
| US05 | Atualização de status da OS | 5 | Sprint 3/4 | Autorização, validação de transição e transação SQL. |
| US06 | Relatório e filtros de OS | 5 | Sprint 3/4 | Consultas com filtros, indicadores e apresentação no dashboard. |

**Total estimado:** 29 pontos. Histórias de 8 pontos ou mais devem ser decompostas se crescerem durante a implementação.

## Cronograma das Sprints
- Sprint 1 (Encontros 01–10): concepção, requisitos, gestão e documentação.
- Sprint 2 (Encontros 11–20): Git, POO, padrões e MVC.
- Sprint 3 (Encontros 21–30): UI/UX, frontend, API REST e JWT.
- Sprint 4 (Encontros 31–40): MySQL, persistência, testes, CI/CD, deploy e documentação final.
