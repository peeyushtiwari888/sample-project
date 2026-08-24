# TaskFlow

A simple task management demo built with Node.js, Express and vanilla JavaScript.

## Features

- Create tasks
- View tasks
- Complete tasks
- Delete tasks
- Task statistics

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000

## API

- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Suggested Git workflow

```text
main
  ↓
feature/add-task-validation
  ↓
Pull Request
```

Create a branch, make a focused change, push it to your repository, and open a pull request against `main`. This makes the project useful for practicing code review with small, understandable changes.
