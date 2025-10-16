# Todo List Application

A simple full-stack todo list application built with React and NestJS for demonstrating CI/CD practices.

## Project Structure

```
.
├── backend/todo-backend/    # NestJS backend API
└── frontend/todo-frontend/  # React frontend application
```

## Features

- ✅ Create, read, update, and delete todos
- ✅ Mark todos as completed/incomplete
- ✅ In-memory data storage
- ✅ RESTful API
- ✅ Modern UI with TailwindCSS
- ✅ Comprehensive test coverage
- ✅ CI/CD ready

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Backend Setup

```bash
cd backend/todo-backend
npm install
npm run start:dev
```

The backend will be available at `http://localhost:3000`.

#### Backend Commands

- `npm run build` - Build the application
- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests
- `npm run test:cov` - Run tests with coverage
- `npm run lint` - Run linter

### Frontend Setup

```bash
cd frontend/todo-frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.

#### Frontend Commands

- `npm run build` - Build for production
- `npm run dev` - Start development server
- `npm run test` - Run tests
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Run linter
- `npm run preview` - Preview production build

### Environment Variables

Frontend environment variables can be configured in `.env` file:

```
VITE_API_URL=http://localhost:3000
```

## API Endpoints

- `GET /todos` - Get all todos
- `GET /todos/:id` - Get a specific todo
- `POST /todos` - Create a new todo
- `PATCH /todos/:id` - Update a todo
- `DELETE /todos/:id` - Delete a todo

## Testing

### Backend Tests

```bash
cd backend/todo-backend
npm test                    # Run unit tests
npm run test:e2e           # Run e2e tests
npm run test:cov           # Generate coverage report
```

### Frontend Tests

```bash
cd frontend/todo-frontend
npm test                    # Run tests
npm run test:coverage      # Generate coverage report
```

## CI/CD Integration

This project is designed to showcase CI/CD practices. Both frontend and backend include:

1. **Build Steps**: TypeScript compilation and bundling
2. **Test Steps**: Unit tests and integration tests
3. **Lint Steps**: Code quality checks
4. **Coverage Reports**: Test coverage analysis

### Example CI/CD Pipeline Steps

1. Install dependencies
2. Run linter
3. Run tests
4. Build application
5. Generate coverage reports

## Architecture

### Backend (NestJS)

- **Module-based architecture**: Organized with TodoModule
- **In-memory storage**: Simple Map-based data store
- **RESTful API**: Standard HTTP methods for CRUD operations
- **Comprehensive testing**: Unit tests and e2e tests

### Frontend (React)

- **Component-based architecture**: Modular React components
- **TailwindCSS styling**: Modern utility-first CSS
- **API service layer**: Abstracted API calls
- **Type-safe**: TypeScript throughout

## License

This project is created for educational purposes.

