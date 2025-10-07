# Todo Frontend

Next.js frontend application for managing todos with authentication.

## 🤖 Built with CodeSurfer
This project was collaboratively built by Wave Navigator and **codersurfer**, 
an AI-powered development assistant.

## Features
- **Authentication**: Sign up, sign in, and sign out with NextAuth v5
- **Todo Management**: Create, read, update, and delete todos
- **Search & Filter**: Search todos by title/description, filter by status and priority
- **Sorting**: Sort by due date, creation date, and priority
- **Responsive Design**: Mobile-friendly interface using shadcn/ui components

## Tech Stack
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Authentication**: NextAuth v5 with email/password provider
- **API Client**: Axios for backend communication
- **Backend**: Node.js backend at http://backend:3001

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend: http://backend:3001

## Docker Setup

The project is configured to run with Docker Compose. Use the main project's docker-compose.yml to start all services:

```bash
cd /home/ubuntu/project
docker-compose up --build
```

## Project Structure

```
src/
├── app/                    # App Router pages
│   ├── api/auth/[...nextauth]/route.ts  # NextAuth API route
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home/dashboard page
│   ├── signin/            # Sign in page
│   ├── signup/            # Sign up page
│   └── signout/           # Sign out page
├── components/            # Reusable components
│   ├── ui/                # shadcn/ui components
│   ├── auth-provider.tsx  # NextAuth provider
│   ├── dashboard.tsx      # Main dashboard
│   ├── todo-list.tsx      # Todo list with search/filter
│   ├── todo-item.tsx      # Individual todo item
│   ├── todo-form.tsx      # Create/edit todo form
│   └── loading-spinner.tsx
└── lib/                   # Utilities and configuration
    ├── api-client.ts      # Backend API client
    ├── auth.ts            # NextAuth configuration
    └── utils.ts           # Utility functions
```

## API Integration

The frontend connects to the backend API at `http://backend:3001` with the following endpoints:

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Todo Management
- `GET /todos` - Get all todos for authenticated user
- `POST /todos` - Create new todo
- `PUT /todos/:id` - Update todo
- `DELETE /todos/:id` - Delete todo
- `GET /todos/search?q=query` - Search todos

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Authentication Flow

1. **Registration**: Users sign up via `/signup` page
2. **Login**: Users sign in via `/signin` page
3. **Session Management**: NextAuth handles JWT tokens and session persistence
4. **Protected Routes**: Dashboard requires authentication, redirects to signin if not authenticated
5. **API Integration**: Auth tokens are automatically included in API requests