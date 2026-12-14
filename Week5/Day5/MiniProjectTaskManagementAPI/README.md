# Mini Project : Task Management API

Express.js API that stores the tasks in a JSON file (`data/tasks.json`).

## Run
```bash
npm install
node app.js   # http://localhost:3000
```

## Routes
| Method | Route | Description |
|---|---|---|
| GET | `/tasks` | All the tasks |
| GET | `/tasks/:id` | One task |
| POST | `/tasks` | Create a task (`title` required, `description` and `completed` optional) |
| PUT | `/tasks/:id` | Update a task (at least one of `title`, `description`, `completed`) |
| DELETE | `/tasks/:id` | Delete a task |

## Examples (curl)
```bash
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title":"Buy milk","description":"2 liters"}'
curl http://localhost:3000/tasks
curl -X PUT http://localhost:3000/tasks/1 -H "Content-Type: application/json" -d '{"completed":true}'
curl -X DELETE http://localhost:3000/tasks/1
```
