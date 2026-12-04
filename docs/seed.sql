USE techos_db;
INSERT INTO clientes (nome, telefone) VALUES
('Indústria Pernambucana Ltda', '(81) 99999-1111'),
('Comércio Belo Jardim S/A', '(81) 98888-2222');

INSERT INTO equipamentos (cliente_id, modelo, numero_serie) VALUES
(1, 'Servidor Dell PowerEdge T40', 'SN-BR-2026-001'),
(2, 'Workstation Lenovo ThinkStation', 'SN-BR-2026-002');

INSERT INTO ordens_servico (cliente_id, equipamento_id, descricao_defeito, status, valor_servico) VALUES
(1, 1, 'Servidor apresenta reinicializações inesperadas', 'ABERTA', 0.00),
(2, 2, 'Estação de trabalho apresenta lentidão', 'EM_ANDAMENTO', 250.00);
