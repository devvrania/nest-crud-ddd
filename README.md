# NestJS CRUD Application with Domain-Driven Design

A production-ready NestJS application implementing CRUD operations following Domain-Driven Design (DDD) principles and best practices.

## Architecture

This application follows a clean architecture with clear separation of concerns:

```
src/
├── domain/           # Domain Layer (Business Logic)
│   ├── user/
│   │   ├── entities/         # Domain entities
│   │   ├── value-objects/    # Value objects
│   │   └── repositories/     # Repository interfaces
│   └── shared/               # Shared domain concepts
├── application/      # Application Layer (Use Cases)
│   └── user/
│       ├── dto/              # Data Transfer Objects
│       ├── use-cases/        # Application use cases
│       └── user.module.ts
├── infrastructure/   # Infrastructure Layer (External Concerns)
│   ├── database/            # Database configuration
│   └── user/
│       ├── persistence/     # TypeORM entities
│       └── repositories/    # Repository implementations
└── presentation/     # Presentation Layer (API)
    ├── user/                # Controllers
    └── filters/             # Exception filters
```

## Features

- ✅ **Domain-Driven Design**: Clean separation of domain, application, infrastructure, and presentation layers
- ✅ **Repository Pattern**: Abstracted data access with interface-based repositories
- ✅ **Value Objects**: Rich domain models with encapsulated business rules
- ✅ **Use Cases**: Single responsibility use cases for each operation
- ✅ **Validation**: DTO validation using class-validator
- ✅ **Error Handling**: Global exception filters with proper HTTP status codes
- ✅ **TypeORM Integration**: PostgreSQL database with TypeORM
- ✅ **Environment Configuration**: Configurable via environment variables

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Nest-Crud
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=nest_crud_db

PORT=3000
NODE_ENV=development
```

4. Create the PostgreSQL database:
```bash
createdb nest_crud_db
```

5. Run the application:
```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

7. Access Swagger documentation:
   - Open your browser and navigate to: `http://localhost:3000/api/docs`
   - The Swagger UI provides an interactive API documentation where you can test all endpoints

## API Documentation

### Swagger UI

The application includes interactive API documentation powered by Swagger. Once the application is running, you can access it at:

**http://localhost:3000/api/docs**

The Swagger UI provides:
- Complete API documentation
- Interactive endpoint testing
- Request/response schemas
- Example values for all DTOs

## API Endpoints

### Health Check

- `GET /api/health` - Check overall application health (includes database status)
- `GET /api/health/db` - Check database connection status specifically

### Users

- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Example Requests

#### Check Database Connection
```bash
# General health check
curl http://localhost:3000/api/health

# Database-specific check
curl http://localhost:3000/api/health/db
```

#### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "devv.rania@gmail.com",
    "firstName": "Rania",
    "lastName": "Developer"
  }'
```

#### Get All Users
```bash
curl http://localhost:3000/api/users
```

#### Get User by ID
```bash
curl http://localhost:3000/api/users/{id}
```

#### Update User
```bash
curl -X PATCH http://localhost:3000/api/users/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "isActive": false
  }'
```

#### Delete User
```bash
curl -X DELETE http://localhost:3000/api/users/{id}
```

## Domain-Driven Design Principles

### Domain Layer
- **Entities**: Rich domain models with business logic (e.g., `User`)
- **Value Objects**: Immutable objects representing domain concepts (e.g., `Email`)
- **Repository Interfaces**: Contracts for data access (e.g., `IUserRepository`)

### Application Layer
- **Use Cases**: Single-purpose operations (e.g., `CreateUserUseCase`)
- **DTOs**: Data transfer objects for input/output validation
- **Application Services**: Orchestrate use cases

### Infrastructure Layer
- **Repository Implementations**: Concrete implementations of domain repositories
- **Persistence Entities**: TypeORM entities for database mapping
- **External Services**: Third-party integrations

### Presentation Layer
- **Controllers**: HTTP request/response handling
- **Exception Filters**: Global error handling
- **Validation Pipes**: Request validation

## Best Practices Implemented

1. **Separation of Concerns**: Each layer has a single responsibility
2. **Dependency Inversion**: Dependencies point inward (domain has no dependencies)
3. **Interface Segregation**: Small, focused interfaces
4. **Single Responsibility**: Each class has one reason to change
5. **Open/Closed Principle**: Open for extension, closed for modification
6. **Validation**: Input validation at the boundary (DTOs)
7. **Error Handling**: Consistent error responses
8. **Type Safety**: Full TypeScript support with strict mode

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Database Migrations

```bash
# Generate migration
npm run migration:generate -- -n MigrationName

# Run migrations
npm run migration:run

# Revert migration
npm run migration:revert
```

## Scripts

- `npm run build` - Build the application
- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with watch
- `npm run start:prod` - Start in production mode
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run test` - Run unit tests

## Project Structure Benefits

1. **Maintainability**: Clear structure makes it easy to find and modify code
2. **Testability**: Layers can be tested independently
3. **Scalability**: Easy to add new features following the same pattern
4. **Team Collaboration**: Clear boundaries reduce merge conflicts
5. **Domain Focus**: Business logic is isolated and protected
