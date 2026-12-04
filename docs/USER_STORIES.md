# User Stories — INVEST + BDD

## [US01] Login
**História:** Como usuário da TechServices, quero autenticar-me com e-mail e senha para acessar as funções autorizadas.
- **Dado** que possuo credenciais válidas, **quando** envio o formulário de login, **então** recebo um JWT válido por até 8 horas.
- **Dado** que informo credenciais inválidas, **quando** tento entrar, **então** recebo HTTP 401 sem receber token.

## [US02] Cadastro de clientes
**História:** Como atendente, quero cadastrar clientes com nome e telefone para associar equipamentos e ordens.
- **Dado** que informo nome e telefone válidos, **quando** salvo o cadastro, **então** o cliente é persistido e recebe identificador.
- **Dado** que omito um campo obrigatório, **quando** tento salvar, **então** recebo mensagem de validação.

## [US03] Cadastro de equipamentos
**História:** Como atendente, quero cadastrar equipamentos vinculados a clientes para manter o histórico técnico.
- **Dado** que seleciono um cliente existente e informo modelo, **quando** salvo, **então** o equipamento fica vinculado ao cliente.
- **Dado** que o cliente não existe, **quando** tento salvar, **então** a operação é recusada.

## [US04] Abertura de Ordem de Serviço
**História:** Como atendente, quero registrar uma OS vinculada a cliente e equipamento para iniciar o atendimento.
- **Dado** que estou autenticado e informo cliente, equipamento e defeito, **quando** clico em Salvar OS, **então** o sistema cria protocolo com status ABERTA e retorna HTTP 201.

## [US05] Atualização de status
**História:** Como técnico, quero atualizar o status da OS para refletir o andamento do serviço.
- **Dado** que estou autenticado e a OS existe, **quando** atualizo o status para EM_ANDAMENTO ou CONCLUIDA, **então** o sistema persiste a mudança e retorna HTTP 200.
- **Dado** que o identificador não existe, **quando** atualizo, **então** recebo HTTP 404.

## [US06] Relatórios e filtros
**História:** Como gestor, quero visualizar totais e filtrar OS por status para acompanhar a operação.
- **Dado** que existem OS cadastradas, **quando** acesso o dashboard, **então** vejo totais por status.
- **Dado** que seleciono um status, **quando** aplico o filtro, **então** vejo apenas as OS correspondentes.
