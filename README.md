# TaskBoard

A small task manager with a Node/Express API and a React client.

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

The API runs at http://localhost:4000 and the client at http://localhost:5173.

## Test accounts

| Username | Password |
| -------- | -------- |
| alice    | alice123 |
| bob      | bob123   |

## API

All task endpoints require an `Authorization: Bearer <token>` header.

- `POST /auth/login` - body `{ "username": string, "password": string }`, returns `{ token, user }`
- `GET /tasks` - returns the logged-in user's tasks
- `POST /tasks` - body `{ "title": string }`, returns the created task
- `PATCH /tasks/:id` - body `{ "completed": boolean }`, returns the updated task
- `DELETE /tasks/:id` - returns `204 No Content`

A task looks like:

```json
{ "id": 1, "title": "Write API documentation", "completed": false, "ownerId": 1 }
```

## Exercise

This app contains exactly three bugs. For each one: find it, explain why it happens, then fix it. Time limit: 30 minutes. Explanations are weighted as heavily as fixes.
