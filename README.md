# API Connect

API REST para gerenciamento de usuários, desenvolvida como MVP para uma startup fictícia, contemplando operações completas de CRUD (Create, Read, Update, Delete).

## Tecnologias utilizadas

- Node.js

- Express

- Nodemon (dependência de desenvolvimento)

## Como executar o projeto localmente

1. Clone o repositório:

```bash

git clone https://github.com/ofmsant/api-connect-miller-ferreira.git

```

2. Acesse a pasta do projeto:

```bash

cd api-connect-miller-ferreira

```

3. Instale as dependências:

```bash

npm install

```

4. Inicie o servidor em modo desenvolvimento:

```bash

npm run dev

```

5. A API estará disponível em:

`http://localhost:3000`

## Endpoints disponíveis

| Método | Endpoint | Descrição | Status |

|--------|----------|-----------|--------|

| GET | `/users` | Lista todos os usuários | 200 |

| GET | `/users/:id` | Busca um usuário pelo ID | 200 / 404 |

| POST | `/users` | Cadastra um novo usuário | 201 / 400 |

| PUT | `/users/:id` | Atualiza um usuário existente | 200 / 404 / 400 |

| DELETE | `/users/:id` | Remove um usuário existente | 204 / 404 |

## Exemplo de requisição (POST /users)

Body:

```json

{

  "nome": "Carlos Lima",

  "email": "carlos@example.com"

}

```

Resposta (201):

```json

{

  "data": {

    "id": 3,

    "nome": "Carlos Lima",

    "email": "carlos@example.com"

  }

}

```

## Autor

Miller S. Ferreira