# Notes Backend API (Prisma + PostgreSQL)

A production-style Notes backend built with **Node.js, Express, Prisma, and PostgreSQL**.

## Features
- JWT-based authentication
- CRUD notes with ownership check
- Soft delete (deleted flag)
- Prisma transactions
- Cursor-based pagination
- Search (title + content)
- Index-optimized queries
- Activity logging

## Tech Stack
- Node.js
- Express
- Prisma ORM
- PostgreSQL
- JWT
- Postman (testing)

## Key Learnings
- Prisma relations & transactions
- Cursor vs offset pagination
- Index usage in real APIs
- Error handling & validation
- Clean service–controller architecture

## 📸 Screenshots

### Prisma Studio
![Prisma Studio](prisma-studio.png)
![Prisma Studio](prisma-studio_(2).png)


## Run Locally
```bash
npm install
npx prisma migrate dev
npm run dev
