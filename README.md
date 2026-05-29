# MERN Task Manager 🚀

A simple full-stack **Task Manager** app built with the MERN stack (MongoDB, Express, React, Node.js), fully containerized with **Docker Compose**.

## Project Structure

```
dockercompose-mern/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx         # Main component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Styles
│   ├── Dockerfile
│   ├── vite.config.js
│   └── package.json
├── server/                 # Express backend
│   ├── models/
│   │   └── Task.js         # Mongoose model
│   ├── routes/
│   │   └── tasks.js        # CRUD routes
│   ├── index.js            # Entry point
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml      # Orchestration
└── README.md
```

## Quick Start

### Run with Docker Compose

```bash
docker-compose up --build
```

### Access the App

| Service  | URL                        |
| -------- | -------------------------- |
| Frontend | http://localhost:5173       |
| Backend  | http://localhost:5000/api   |
| MongoDB  | mongodb://localhost:27017   |

### Stop

```bash
docker-compose down
```

### Stop & remove data

```bash
docker-compose down -v
```

## API Endpoints

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| GET    | /api/tasks       | Get all tasks   |
| GET    | /api/tasks/:id   | Get single task |
| POST   | /api/tasks       | Create task     |
| PUT    | /api/tasks/:id   | Update task     |
| DELETE | /api/tasks/:id   | Delete task     |

## Tech Stack

- **MongoDB 7** — NoSQL database
- **Express 4** — Node.js web framework
- **React 18** — Frontend UI (Vite)
- **Node.js 20** — Runtime
- **Docker Compose** — Container orchestration
