# Architecture Overview

## Domain-Driven Design Layers

### 1. Domain Layer (`src/domain/`)
The core business logic layer with no external dependencies.

**Components:**
- **Entities**: Rich domain models with business logic (e.g., `User`)
- **Value Objects**: Immutable objects representing domain concepts (e.g., `Email`)
- **Repository Interfaces**: Contracts defining data access requirements

**Key Principles:**
- No dependencies on other layers
- Contains business rules and domain logic
- Entities are rich objects with behavior, not just data containers

### 2. Application Layer (`src/application/`)
Orchestrates use cases and coordinates between domain and infrastructure.

**Components:**
- **Use Cases**: Single-purpose operations (e.g., `CreateUserUseCase`)
- **DTOs**: Data Transfer Objects for validation and data transformation
- **Application Services**: Coordinate use cases

**Key Principles:**
- Depends only on domain layer
- Each use case represents a single business operation
- DTOs handle input/output validation

### 3. Infrastructure Layer (`src/infrastructure/`)
Handles external concerns like database, file system, external APIs.

**Components:**
- **Repository Implementations**: Concrete implementations of domain repositories
- **Persistence Entities**: TypeORM entities for database mapping
- **Database Configuration**: TypeORM setup and configuration

**Key Principles:**
- Implements interfaces defined in domain layer
- Handles technical details (ORM, database, etc.)
- Maps between domain entities and persistence entities

### 4. Presentation Layer (`src/presentation/`)
Handles HTTP requests and responses.

**Components:**
- **Controllers**: Handle HTTP requests, delegate to use cases
- **Exception Filters**: Global error handling
- **Validation Pipes**: Request validation (configured in main.ts)

**Key Principles:**
- Thin layer that delegates to application layer
- Handles HTTP-specific concerns
- Transforms DTOs to/from HTTP requests/responses

## Dependency Flow

```
Presentation → Application → Domain
     ↓              ↓
Infrastructure → Domain
```

All dependencies point inward toward the domain layer.

## Module Structure

### User Module Flow

1. **Domain**: `User` entity, `Email` value object, `IUserRepository` interface
2. **Infrastructure**: `UserRepository` implementation, `UserEntity` (TypeORM)
3. **Application**: Use cases (Create, Read, Update, Delete), DTOs
4. **Presentation**: `UserController` with REST endpoints

## Data Flow Example: Creating a User

1. **HTTP Request** → `UserController.create()`
2. **Validation** → `CreateUserDto` validated by class-validator
3. **Use Case** → `CreateUserUseCase.execute()`
4. **Domain Logic** → `User.create()` with business rules
5. **Repository** → `UserRepository.save()` (infrastructure)
6. **Database** → TypeORM saves to PostgreSQL
7. **Response** → `UserResponseDto` returned to client

## Benefits of This Architecture

1. **Testability**: Each layer can be tested independently
2. **Maintainability**: Clear separation of concerns
3. **Flexibility**: Easy to swap implementations (e.g., change database)
4. **Scalability**: Easy to add new features following the same pattern
5. **Domain Focus**: Business logic is protected and isolated

## Adding New Features

To add a new feature (e.g., Product):

1. **Domain**: Create `Product` entity, value objects, `IProductRepository`
2. **Infrastructure**: Implement `ProductRepository`, `ProductEntity`
3. **Application**: Create use cases and DTOs
4. **Presentation**: Create `ProductController`

Follow the same pattern as the User module.
