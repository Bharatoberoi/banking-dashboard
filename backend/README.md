# Service Catalog Backend

Node.js, Express, Socket.IO, JWT, bcrypt, local JSON storage, and CSV/XLSX import/export for a collaborative service catalog dashboard.

## Setup

```bash
cd backend
npm install
copy .env.example .env
npm run seed
npm run dev
```

The API runs on `http://localhost:3000`.

Seeded admin credentials after `npm run seed`:

- Username: `admin`
- Password: `admin123`

## Endpoints

- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/catalog`
- `POST /api/catalog`
- `PUT /api/catalog/:id`
- `DELETE /api/catalog/:id`
- `POST /api/import`
- `GET /api/export`
- `GET /api/audit`

Protected endpoints require `Authorization: Bearer <token>`.

## Socket Events

The server broadcasts:

- `catalog_updated`
- `row_added`
- `row_updated`
- `row_deleted`
- `online_users`

Data is stored in `data/users.json`, `data/catalog.json`, and `data/audit.json`.
