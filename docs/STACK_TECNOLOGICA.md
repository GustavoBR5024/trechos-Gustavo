# Matriz de decisão — Stack Tecnológica

| Critério | Node.js + Express | PHP 8 + XAMPP |
|---|---|---|
| Ecossistema | NPM amplo; JavaScript no cliente e servidor | Composer; integração tradicional com Apache |
| Execução | Event Loop e operações assíncronas | Request/Response via servidor web |
| JSON | Suporte nativo e natural para APIs | Suporte disponível por `json_encode`/`json_decode` |
| MySQL | `mysql2` com prepared statements e pool | PDO com prepared statements |
| Integração com frontend | Compartilha linguagem JavaScript | Integração HTTP independente da linguagem |

## Stack escolhida
**Node.js 20+ + Express + MySQL 8**, com HTML5, CSS3 e JavaScript ES Modules no frontend.

## Justificativa
A escolha permite usar JavaScript em toda a aplicação, favorece operações assíncronas e facilita a implementação dos endpoints REST e do envelope JSON. O uso de `bcryptjs`, `jsonwebtoken`, `mysql2` e consultas parametrizadas atende aos RNFs de segurança. O CSS responsivo e a separação MVC apoiam acessibilidade, compatibilidade e manutenibilidade. O XAMPP pode ser utilizado para disponibilizar o serviço MySQL localmente.
