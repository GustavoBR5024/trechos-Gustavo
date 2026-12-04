# Dossiê de Concepção — TechOS
**Estudante:** Gustavo  
**Unidade:** Desenvolvimento de Sistemas — SENAI Belo Jardim  
**Docente:** Ryan Oliveira  
**Projeto:** Gestão de Ordens de Serviço da TechServices

## Problema e visão
O TechOS organiza o atendimento técnico por meio de clientes, equipamentos e ordens de serviço, permitindo acompanhar status e registrar atendimentos.

## Arquitetura
Aplicação web em três camadas: frontend HTML/CSS/JavaScript; API Node.js/Express comunicando por HTTP/JSON; persistência MySQL acessada por consultas SQL parametrizadas.

## Escopo inicial
- Autenticação de usuários.
- Cadastro e consulta de clientes e equipamentos (estrutura relacional).
- Abertura, listagem, atualização e exclusão de ordens de serviço.
- Dashboard com indicadores e filtros.
- Segurança JWT, testes e documentação.

## Qualidade
Os oito RNFs mensuráveis estão em `RNF.md`. A stack escolhida e sua justificativa estão em `STACK_TECNOLOGICA.md`. As seis histórias e estimativas estão em `ESTIMATIVAS.md` e `USER_STORIES.md`.

## Plano
Quatro Sprints de dez encontros cada, conforme o guia prático. O status de cada evidência e as ações externas pendentes estão na matriz `MATRIZ_ENTREGAS_40_ENCONTROS.md`.

## Decisões e limites
O projeto usa Node.js 20+, Express e MySQL. O repositório local contém os artefatos e instruções; criação de Issues, Projects, Milestones, Pull Requests, Releases, protótipo público e deploy dependem de ações autenticadas nas plataformas externas e não são declarados como realizados neste pacote.
