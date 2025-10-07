# Full-Stack Todo Application

A modern todo application built with Next.js frontend and NestJS backend, containerized with Docker Compose.

## 🤖 Built with CodeSurfer
This project was collaboratively built by [User Name] and **codersurfer**, an AI-powered development assistant.

## Features
- ✅ Create, read, update, and delete todos
- 🔄 Real-time updates with Redis caching
- 🗄️ PostgreSQL database for persistent storage
- 🐳 Dockerized architecture for easy deployment
- 🌐 Daytona preview integration with authentication headers

## Tech Stack
- **Frontend**: Next.js 14, React, TypeScript
- **Backend**: NestJS, TypeScript, PostgreSQL, Redis
- **Database**: PostgreSQL 15
- **Cache**: Redis 7
- **Containerization**: Docker, Docker Compose
- **Preview**: Daytona with custom authentication headers

## Quick Start (Plug & Play)

1. **Clone and setup**
   ```bash
   # Copy environment template
   cp .env.example .env
   
   # Start all services
   docker-compose up --build
   ```

2. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - PostgreSQL: localhost:5432
   - Redis: localhost:6379
   - Daytona Preview: Open `preview.html` in browser

## Daytona Preview Access

### Using the Preview HTML
1. Open `preview.html` in your web browser
2. The page will attempt to embed the Daytona preview
3. Due to browser security, headers may need server-side configuration

### Required Authentication Headers
For direct access to the Daytona preview, these headers are required:
- `X-Daytona-Preview-Token: xeh8dr4c6oqw4awwqci73fouybb2o4ri`
- `X-Daytona-Skip-Preview-Warning: true`

### Alternative Access Methods
If the iframe doesn't work due to security restrictions:
- Access directly: https://preview.daytona.io
- Use browser developer tools to add headers
- Implement server-side proxy for production

## Project Structure
```
project/
├── frontend/          # Next.js application
│   ├── Dockerfile
│   └── (Next.js source files)
├── backend/           # NestJS API
│   ├── Dockerfile
│   └── (NestJS source files)
├── docker-compose.yml # Multi-service orchestration
├── .env.example       # Environment template
├── preview.html       # Daytona preview access page
└── README.md
```

## Docker Services
- **frontend**: Next.js app on port 3000
- **backend**: NestJS API on port 3001
- **db**: PostgreSQL database on port 5432
- **redis**: Redis cache on port 6379

## Development
All services communicate using Docker service names:
- Frontend → Backend: `http://backend:3001`
- Backend → Database: `postgres://todo_user:todo_pass@db:5432/todoapp`
- Backend → Redis: `redis://redis:6379`

## Environment Variables
See `.env.example` for all required environment variables. Copy to `.env` and customize as needed.