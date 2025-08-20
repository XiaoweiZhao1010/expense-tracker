# Expense Tracker

This is a full stack Expense Tracker application with a React frontend, Express backend, and MongoDB database.

## Structure

- `frontend/` - React app
- `backend/` - Express API server

## Setup

### Backend

1. `cd backend`
2. `npm install` (already done)
3. Configure MongoDB connection and port in `.env` (see example below)
4. `npm run dev` (recommended, uses nodemon) or `node index.js`

#### Example `.env` file

```
MONGO_URI=mongodb://localhost:27017/expense-tracker
PORT=8080
```

### Frontend

1. `cd frontend`
2. `npm start`

---

## Features

- Add, view, edit, and delete expenses
- Persistent storage with MongoDB

---

## API Endpoints (Backend)

- `GET    /api/expenses` - List all expenses
- `POST   /api/expenses` - Add a new expense
- `PUT    /api/expenses/:id` - Update an expense
- `DELETE /api/expenses/:id` - Delete an expense

## CORS

CORS is enabled for local development (frontend and backend on different ports).

---

## Next Steps

- Add authentication (optional)
