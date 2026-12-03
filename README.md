# TaskBoard

A small task manager with a Node/Express API and a React client. It is intentionally small so it can be read in about five minutes.

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

The API runs at http://localhost:4000 and the client at http://localhost:5173. Stop both with `Ctrl+C`.

The API keeps its data in memory. Restarting it restores the seeded tasks, which is useful after you delete things while testing.

## Test accounts

| Username | Password |
| -------- | -------- |
| alice    | alice123 |
| bob      | bob123   |

Alice owns tasks with ids 1-8. Bob owns tasks with ids 9-16.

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

## Your task

This app contains exactly three bugs, listed below as tickets. For each one:

1. Reproduce it with the steps given.
2. Explain the root cause.
3. Fix it.

Time limit: 30 minutes. Explanations are weighted as heavily as fixes.

## Bug 1 - A new task does not appear in the list

Scope: client (frontend).

**Steps to reproduce:**

1. Log in as `alice` / `alice123`.
2. Open the browser DevTools and go to the Network tab.
3. Type "My new task" into the "Add a task" field and click "Add task".
4. The Network tab shows `POST /tasks` returning `201 Created`, and the input clears.
5. The new task does not appear in the list.
6. Refresh the page: the task is there.

**Expected after your fix:** the new task appears in the list immediately, without a refresh. Be ready to explain why the list did not update in the first place.

## Bug 2 - Complete/Undo and Delete do nothing

Scope: client and API integration.

**Steps to reproduce:**

1. Log in as `alice` / `alice123`.
2. Click "Complete" (or "Undo") on a task, and click "Delete" on another task.
3. Nothing changes in the list.
4. Open the DevTools Console: there is a CORS error about the preflight response, for example "Method PATCH is not allowed by Access-Control-Allow-Methods in preflight response".
5. In the Network tab, the `OPTIONS` preflight for the PATCH or DELETE returns `Access-Control-Allow-Methods: GET,POST`, and the actual request is blocked.
6. The same request succeeds from the command line (see "Checking the API directly" below), which shows the route itself works.

**Expected after your fix:** Complete/Undo and Delete work from the browser, and the API still accepts requests only from http://localhost:5173.

## Bug 3 - A user can modify another user's tasks

Scope: API (server).

This bug has no visible UI symptom, because the task list only shows your own tasks.

**Steps to reproduce:**

1. Get a token for `bob` using the commands in "Checking the API directly" below.
2. As bob, delete one of alice's tasks (ids 1-8), for example task 1:

   ```bash
   curl -i -X DELETE http://localhost:4000/tasks/1 -H "Authorization: Bearer $TOKEN"
   ```

   The app returns `204 No Content`, and alice's task is gone.

3. As bob, update one of alice's tasks, for example task 2:

   ```bash
   curl -i -X PATCH http://localhost:4000/tasks/2 \
     -H "Authorization: Bearer $TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"completed":true}'
   ```

   The app returns `200 OK` with the updated task.

4. Confirm bob can still modify his own tasks (ids 9-16).
5. Restart the API to restore the seed data.

**Expected after your fix:** bob gets `404 Not Found` when he tries to PATCH or DELETE alice's tasks, on both endpoints, while his own tasks keep working.

## Checking the API directly

Get a token (bash):

```bash
TOKEN=$(curl -s -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"bob","password":"bob123"}' \
  | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>console.log(JSON.parse(d).token))")

echo "$TOKEN"
```

On Windows PowerShell, `curl` is an alias for `Invoke-WebRequest`, so use `curl.exe`:

```powershell
$token = (Invoke-RestMethod -Method Post -Uri http://localhost:4000/auth/login -ContentType "application/json" -Body '{"username":"bob","password":"bob123"}').token
curl.exe -i -X DELETE http://localhost:4000/tasks/1 -H "Authorization: Bearer $token"
```

Useful requests (bash, with `$TOKEN` set):

```bash
# list bob's tasks
curl -s http://localhost:4000/tasks -H "Authorization: Bearer $TOKEN"

# update one of bob's tasks
curl -i -X PATCH http://localhost:4000/tasks/9 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# delete one of bob's tasks
curl -i -X DELETE http://localhost:4000/tasks/16 -H "Authorization: Bearer $TOKEN"
```
