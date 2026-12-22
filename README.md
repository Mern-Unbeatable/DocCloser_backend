# DocCloser Lead Collection API

Express.js + Prisma backend for collecting doctor website demo requests.

Anyone can submit a lead with name, phone number, and email. Only the seeded admin can log in, view the full lead list, and delete leads.

## Stack

- Express.js
- Prisma ORM
- PostgreSQL
- JWT admin auth
- Modular feature folders

## Setup

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

Server: `http://localhost:3000`

Allowed frontend origins:

- `https://doccloser.maktechgroup.tech`
- `http://localhost:5173`
- `http://localhost:4321`
- `http://localhost:5174`

## Admin login

- Phone: `01755555555`
- Password: `12345`

## APIs

### Health

`GET /api/v1/health`

### Submit demo request (public)

`POST /api/v1/leads`

```json
{
  "name": "Dr. Rahman",
  "phoneNumber": "01712345678",
  "email": "rahman@example.com"
}
```

The same phone number or email can submit only once.

### Admin login

`POST /api/v1/auth/login`

```json
{
  "phoneNumber": "01755555555",
  "password": "12345"
}
```

### Lead list (admin only)

`GET /api/v1/leads`

Header:

```
Authorization: Bearer <token>
```

Optional query: `page`, `limit`, `search`

### Delete lead (admin only)

`DELETE /api/v1/leads/:id`

Header:

```
Authorization: Bearer <token>
```

## Project structure

```
src/
  config/
  middlewares/
  modules/
    auth/
    lead/
  routes/
  utils/
  app.ts
  server.ts
prisma/
  schema.prisma
  seed.ts
```
