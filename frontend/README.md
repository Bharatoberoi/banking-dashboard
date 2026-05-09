# Service Catalog Frontend

React + Vite dashboard for a real-time collaborative service catalog. The interface uses a dark sidebar, dashboard cards, filters, search, table actions, import/export controls, and Socket.IO live updates.

## Setup

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173` and expects the backend on `http://localhost:3000`.

## Environment

Optional `.env` values:

```bash
VITE_API_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

## Features

- JWT login/register and protected routes
- Dashboard layout with sidebar navigation
- Search, filters, pagination, and sorting
- Add/edit modal
- CSV/XLSX import and CSV export
- Socket.IO real-time updates
- Online users count and live connection indicator
- Toast notifications and row update animation
