# Relatório de Qualidade — TechOS

**Ambiente:** preencher (CPU, RAM, sistema operacional, versão Node.js e MySQL).  
**Data da execução:** preencher após executar os testes.

| Métrica | Resultado medido | Critério |
|---|---:|---|
| Latência média da API | PREENCHER | Meta de referência RNF01: até 250 ms no P95 |
| Percentil 95 | PREENCHER | Até 250 ms |
| Requisições por segundo | PREENCHER | Registrar resultado real |
| Cobertura de testes | PREENCHER | Registrar percentual real |
| Lighthouse — Acessibilidade | PREENCHER | Meta superior a 85 |

## Comandos
- `npm test`
- `npm run test:coverage`
- `npx autocannon -c 50 -d 10 http://localhost:3000/api/health`

**Importante:** não inserir valores estimados como se fossem medições. Anexar a captura real do Lighthouse em `docs/lighthouse-score.png` depois da auditoria.
