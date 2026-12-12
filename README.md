# Tally API

The Tally API is a backend for organizing a business's daily sales. It is built with NestJS, Prisma, and PostgreSQL, with AWS services simulated locally by Floci.

## Stack

- NestJS 12 and TypeScript
- PostgreSQL for relational data
- Prisma ORM 7
- DynamoDB, S3, and CloudWatch simulated by Floci
- JWT authentication
- bcrypt password hashing

## Local architecture

The `docker-compose.yml` file provides:

| Service | Purpose | Local address |
| --- | --- | --- |
| PostgreSQL | Users and products | `localhost:5435` |
| Floci | DynamoDB, S3, and CloudWatch | `localhost:4566` |

PostgreSQL uses the `tally` database, the `tally` user, and `tally_local_password` by default.

Profile images are stored in the S3 bucket `tally-profile-images`. Daily sales documents are stored in the `tally-sales` DynamoDB table.

## Configuration

```bash
pnpm install
copy .env.example .env
```

Make sure these variables are configured in `.env`:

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
# Optional: access token lifetime in seconds (default: 24 hours)
JWT_ACCESS_TTL_SECONDS=86400
```

Do not use the example secrets in production.

## Infrastructure

With Docker Desktop running:

```bash
docker compose up -d
docker compose ps
```

Stop the containers without deleting data:

```bash
docker compose down
```

Stop the containers and delete local volumes:

```bash
docker compose down -v
```

## Prisma and migrations

The Prisma schema is located at `prisma/schema.prisma`, and the CLI configuration is in `prisma7.config.ts`.

```bash
pnpm run prisma-generate-postgresql
pnpm run prisma-migrate-dev --name migration_name
pnpm run prisma-migrate-deploy
```

The `Users` model has a one-to-many relationship with `User_Products`. When a user is deleted, their products are deleted through cascade delete.

## Authentication

### Sign in

```http
POST /auth/signin
Content-Type: application/json
```

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

Response:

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

All other endpoints require:

```http
Authorization: Bearer <access_token>
```

## Users

- `POST /users`
- `GET /users`
- `GET /users/:id`
- `PATCH /users/:id`
- `DELETE /users/:id`

Create and update use `multipart/form-data`. The profile image must be sent in the `avatar` field. Other fields are `name`, `email`, `password`, and `business_description`.

Passwords are stored only as bcrypt hashes and are never returned by the API.
When present, `avatar_path` in `GET /users/:id` is a complete URL to the image in
the configured S3/Floci endpoint.

## User products

- `POST /user-products`
- `GET /user-products?page=1&limit=10`
- `GET /user-products/:id`
- `PATCH /user-products/:id`
- `DELETE /user-products/:id`

The `user_id` is taken from the JWT token. The API prevents a user from creating, viewing, editing, or deleting another user's products.

Example:

```json
{
  "name": "Hydrating Shampoo",
  "price": 29.9,
  "quantity": 10
}
```

## Daily sales closing

### Create a sales document

```http
POST /sales
Content-Type: application/json
```

```json
{
  "date": "2026-12-07",
  "coworkers": "Mariana and Camila",
  "products": [
    {
      "name": "Hydrating Shampoo",
      "quantity": 3,
      "unit_price": 29.9,
      "total": 89.7
    },
    {
      "name": "Matte Liquid Lipstick",
      "quantity": 4,
      "unit_price": 19.9,
      "total": 79.6
    }
  ],
  "total": 169.3,
  "total_items": 7
}
```

The API generates `user_id` and `closed_at`. The document is stored in Floci's DynamoDB.

### List sales documents

```http
GET /sales
```

The endpoint filters documents by the `user_id` in the JWT token.

## Accessing Floci

```bash
aws --endpoint-url=http://localhost:4566 s3 ls
aws --endpoint-url=http://localhost:4566 s3 ls s3://tally-profile-images --recursive
aws --endpoint-url=http://localhost:4566 dynamodb list-tables
curl http://localhost:4566/_localstack/health
```

## Main scripts

```bash
pnpm run start:dev
pnpm run build
pnpm run lint
pnpm run test
pnpm run prisma-migrate-dev --name migration_name
pnpm run prisma-generate-postgresql
```

## License

Private project under development.
