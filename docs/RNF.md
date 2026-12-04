# Requisitos Não Funcionais (RNF) — TechOS

Os requisitos abaixo são mensuráveis e vinculados às características de qualidade da ISO/IEC 25010.

| ID | Categoria | Requisito verificável |
|---|---|---|
| RNF01 | Desempenho | A API deverá responder em até **250 ms** no percentil 95, sob carga de **50 requisições simultâneas**, em ambiente de homologação controlado. |
| RNF02 | Segurança — armazenamento de senhas | Senhas serão armazenadas somente como hash **bcrypt com custo mínimo 10**; nenhuma senha em texto puro será persistida. |
| RNF03 | Segurança — autenticação | Rotas privadas exigirão token **Bearer JWT**, com expiração padrão de **8 horas**. |
| RNF04 | Acessibilidade — WCAG 2.1 AA | Texto comum deverá atingir contraste mínimo de **4,5:1**; todos os controles serão operáveis por teclado e terão rótulos acessíveis. |
| RNF05 | Compatibilidade | As telas deverão funcionar nas versões atuais de Chrome, Edge e Firefox e em viewport móvel de **375 px** sem rolagem horizontal da página. |
| RNF06 | Confiabilidade | Falhas de persistência deverão retornar envelope JSON uniforme e não deixar transações parcialmente aplicadas; operações transacionais usarão `COMMIT`/`ROLLBACK`. |
| RNF07 | Manutenibilidade | O código deverá manter separação MVC, módulos com responsabilidade única e testes automatizados executáveis por `npm test`. |
| RNF08 | Proteção de dados | Consultas SQL deverão usar parâmetros preparados; segredos ficarão em `.env`, ignorado pelo Git, e nunca serão publicados no repositório. |

## Verificação
- RNF01: executar `npx autocannon -c 50 -d 10 http://localhost:3000/api/health` e registrar métricas em `RELATORIO_QUALIDADE.md`.
- RNF02/RNF03: conferir `senha_hash`, `bcryptjs`, middleware JWT e expiração do token.
- RNF04/RNF05: validar teclado, contraste e viewport no Lighthouse/DevTools.
- RNF06/RNF07/RNF08: executar testes, revisar transações e inspecionar todas as queries.
