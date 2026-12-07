# Tally API

API do Tally, uma aplicação para organizar as vendas diárias de um negócio. O backend foi construído com NestJS, Prisma e PostgreSQL, com serviços AWS simulados localmente pelo Floci.

## Stack

- NestJS 12 e TypeScript
- PostgreSQL para dados relacionais
- Prisma ORM 7
- DynamoDB, S3 e CloudWatch simulados pelo Floci
- JWT para autenticação
- bcrypt para hash de senhas

## Arquitetura local

O `docker-compose.yml` disponibiliza:

| Serviço | Uso | Acesso local |
| --- | --- | --- |
| PostgreSQL | Usuários e produtos | `localhost:5435` |
| Floci | DynamoDB, S3 e CloudWatch | `localhost:4566` |

O PostgreSQL usa o banco `tally`, usuário `tally` e senha `tally_local_password` por padrão.

O S3 armazena imagens no bucket `tally-profile-images`. Os documentos de fechamento de vendas ficam na tabela DynamoDB `tally-sales`.

## Configuração

```bash
pnpm install
copy .env.example .env
```

Confirme estas variáveis no `.env`:

```env
DATABASE_URL="postgresql://tally:tally_local_password@localhost:5435/tally?schema=public"
AWS_DEFAULT_REGION=sa-east-1
AWS_ACCESS_KEY_ID=test
AWS_SECRET_ACCESS_KEY=test
S3_ENDPOINT=http://localhost:4566
S3_PROFILE_IMAGES_BUCKET=tally-profile-images
DYNAMODB_ENDPOINT=http://localhost:4566
DYNAMODB_SALES_TABLE=tally-sales
JWT_ACCESS_SECRET=change-this-access-secret
JWT_REFRESH_SECRET=change-this-refresh-secret
```

Não use os segredos de exemplo em produção.

## Infraestrutura

Com o Docker Desktop iniciado:

```bash
docker compose up -d
docker compose ps
```

Parar sem apagar dados:

```bash
docker compose down
```

Parar e apagar volumes:

```bash
docker compose down -v
```

## Prisma e migrations

O schema está em `prisma/schema.prisma` e a configuração da CLI em `prisma7.config.ts`.

```bash
pnpm run prisma-generate-postgresql
pnpm run prisma-migrate-dev --name nome_da_migration
pnpm run prisma-migrate-deploy
```

O model `Users` possui relação 1:N com `User_Products`. Ao excluir um usuário, seus produtos são excluídos por cascade.

## Autenticação

### Login

```http
POST /auth/signin
Content-Type: application/json
```

```json
{
  "email": "usuario@email.com",
  "password": "senha"
}
```

Resposta:

```json
{
  "access_token": "...",
  "refresh_token": "..."
}
```

### Refresh token

```http
POST /auth/refresh
Content-Type: application/json
```

```json
{
  "refresh_token": "..."
}
```

Os demais endpoints exigem:

```http
Authorization: Bearer <access_token>
```

## Usuários

- `POST /users`
- `GET /users`
- `GET /users/:id`
- `PATCH /users/:id`
- `DELETE /users/:id`

Create e update usam `multipart/form-data`. O avatar deve ser enviado no campo `avatar`. Os campos são `name`, `email`, `password` e `business_description`.

A senha é salva somente como hash bcrypt e nunca é retornada pela API.

## Produtos do usuário

- `POST /user-products`
- `GET /user-products?page=1&limit=10`
- `GET /user-products/:id`
- `PATCH /user-products/:id`
- `DELETE /user-products/:id`

O `user_id` é obtido do token JWT. A API impede que um usuário crie, consulte, edite ou exclua produtos de outro usuário.

Exemplo:

```json
{
  "name": "Shampoo Hidratante",
  "price": 29.9,
  "quantity": 10
}
```

## Fechamento diário de vendas

### Criar documento

```http
POST /sales
Content-Type: application/json
```

```json
{
  "date": "2026-12-07",
  "coworkers": "Mariana e Camila",
  "products": [
    {
      "name": "Shampoo Hidratante",
      "quantity": 3,
      "unit_price": 29.9,
      "total": 89.7
    },
    {
      "name": "Batom Líquido Matte",
      "quantity": 4,
      "unit_price": 19.9,
      "total": 79.6
    }
  ],
  "total": 169.3,
  "total_items": 7
}
```

O `user_id` e o `closed_at` são gerados pela API. O documento é salvo no DynamoDB do Floci.

### Listar documentos

```http
GET /sales
```

O endpoint filtra os documentos pelo `user_id` presente no token.

## Acessando o Floci

```bash
aws --endpoint-url=http://localhost:4566 s3 ls
aws --endpoint-url=http://localhost:4566 s3 ls s3://tally-profile-images --recursive
aws --endpoint-url=http://localhost:4566 dynamodb list-tables
curl http://localhost:4566/_localstack/health
```

## Scripts principais

```bash
pnpm run start:dev
pnpm run build
pnpm run lint
pnpm run test
pnpm run prisma-migrate-dev --name nome_da_migration
pnpm run prisma-generate-postgresql
```

## Licença

Projeto privado e em desenvolvimento.
