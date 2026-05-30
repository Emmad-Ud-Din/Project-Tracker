# Kanban Task Tracker

A full-stack kanban board for managing tasks across three stages: **To Do**, **In Progress**, and **Done**.

Built with a React frontend and a Node.js/Express REST API backed by MongoDB Atlas.

## Features

- Register and login with email and password
- Each user's tasks are private — isolated by account
- Drag and drop tasks between columns
- Create and delete tasks
- Paginated task loading
- JWT authentication with auto logout on session expiry
- Rate limiting on auth endpoints
- Optimistic UI updates with rollback on failure
- Error handling and loading states throughout

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, @hello-pangea/dnd |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT, bcryptjs |

## Project Structure

```
kanban/
├── kanban-backend/     # REST API
└── kanban-frontend/    # React app
```

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/kanban.git
cd kanban
```

### 2. Set up the backend

```bash
cd kanban-backend
npm install
```

Create `kanban-backend/.env`:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_here
PORT=5000
```

```bash
node server.js
```

### 3. Set up the frontend

```bash
cd kanban-frontend
npm install
```

Create `kanban-frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

```bash
npm start
```

App opens at `http://localhost:3000`.

## API Overview

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/tickets` | Yes | Get tickets (paginated) |
| POST | `/api/tickets` | Yes | Create ticket |
| PUT | `/api/tickets/:id` | Yes | Update status |
| DELETE | `/api/tickets/:id` | Yes | Delete ticket |

See [kanban-backend/README.md](kanban-backend/README.md) for full API reference.
