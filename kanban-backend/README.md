# Kanban Backend

REST API for the kanban task tracker, built with Node.js, Express, and MongoDB.

## Stack

- **Express 5** — HTTP server and routing
- **Mongoose** — MongoDB ODM
- **JWT + bcryptjs** — authentication
- **Morgan** — request logging
- **dotenv** — environment config

## Getting Started

### Prerequisites

- Node.js 18+
- A running MongoDB instance (local or Atlas)

### Install

```bash
npm install
```

### Environment variables

Create a `.env` file in the project root:

```
MONGO_URI=mongodb://localhost:27017/kanban
JWT_SECRET=your_secret_here
PORT=5000
```

### Run

```bash
node server.js
```

Server starts on `http://localhost:5000` by default.

## API Reference

### Auth routes (no token required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user, returns JWT |
| POST | `/api/auth/login` | Login, returns JWT |

Request body for both:
```json
{ "email": "user@example.com", "password": "yourpassword" }
```

Response:
```json
{ "token": "<jwt>" }
```

### Ticket routes (JWT required)

All ticket routes require a valid JWT in the `Authorization` header:

```
Authorization: Bearer <token>
```

Tickets are scoped to the authenticated user — each user only sees and manages their own tickets.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tickets` | Get your tickets (paginated) |
| POST | `/api/tickets` | Create a ticket |
| PUT | `/api/tickets/:id` | Update ticket status |
| DELETE | `/api/tickets/:id` | Delete a ticket |

### Pagination

`GET /api/tickets` accepts optional query params:

```
GET /api/tickets?page=1&limit=3
```

Response shape:

```json
{
  "tickets": [...],
  "total": 42,
  "page": 1,
  "totalPages": 14
}
```

### Ticket schema

```json
{
  "_id": "string",
  "userId": "string",
  "title": "string (required)",
  "description": "string",
  "status": "To Do | In Progress | Done",
  "createdAt": "ISO date",
  "updatedAt": "ISO date"
}
```

## Project Structure

```
kanban-backend/
├── server.js                 # Entry point, middleware, error handler
├── routes/
│   ├── auth.js               # Register and login routes
│   └── tickets.js            # Ticket routes (protected)
├── controllers/
│   ├── authController.js     # Register and login logic
│   └── ticketsController.js  # Ticket CRUD, scoped by userId
├── middleware/
│   └── auth.js               # JWT verification
└── models/
    ├── user.js               # User schema
    └── ticket.js             # Ticket schema (with userId)
```
