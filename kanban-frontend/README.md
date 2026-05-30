# Kanban Frontend

React frontend for the kanban-like task tracker. Supports drag-and-drop between columns, creating tickets, and deleting tickets.

## Stack

- **React 19**
- **@hello-pangea/dnd** — drag and drop
- **Create React App**

## Getting Started

### Prerequisites

- Node.js 18+
- The [kanban backend](../kanban-backend) running on port 5000

### Install

```bash
npm install
```

### Environment variables

Create a `.env` file in the project root:

```
REACT_APP_API_URL=http://localhost:5000/api
```

### Run

```bash
npm start
```

App opens at `http://localhost:3000`.

## Features

- Register and login with email and password — JWT stored in `localStorage`
- Each user sees only their own tickets
- Three columns: **To Do**, **In Progress**, **Done**
- Drag tickets between columns — status persisted to the backend
- Create tickets with a title and optional description
- Delete tickets
- Paginated ticket loading with a "Load more" button
- Loading spinner on initial fetch
- Error banner with dismiss for failed API calls
- Optimistic UI updates with rollback on drag failure
- Sign out clears the session

## Project Structure

```
src/
├── App.js                    # State management, API calls, auth flow
└── components/
    ├── AuthForm.js           # Login and register form
    ├── Board.js              # DragDropContext and column layout
    ├── Column.js             # Droppable column with ticket list
    ├── TicketCard.js         # Draggable ticket card
    └── AddTicketForm.js      # Create ticket form
```
