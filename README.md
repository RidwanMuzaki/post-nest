# NestJS Blog API

Simple REST API built with NestJS, TypeScript, MySQL, and JWT Authentication.

## Features

- User Registration
- User Login
- JWT Authentication
- CRUD Posts
- CRUD Users
- Relational Database (User has many Posts)
- E2E Testing for Authentication API

---

## Tech Stack

- NestJS
- TypeScript
- MySQL
- TypeORM
- Passport JWT
- Supertest

---

## Project Pattern

This project uses a **Feature-Based Modular Layered Architecture**.

---

## Why This Pattern?

The project uses a Feature-Based Modular Layered Architecture because it aligns with NestJS best practices and promotes clear separation of concerns.

### Advantages

#### 1. Better Maintainability

Each feature is isolated in its own module. Changes to the Posts feature do not affect the Auth or Users feature.

#### 2. Scalability

New features can be added as separate modules without modifying existing modules significantly.

#### 3. Separation of Concerns

Each layer has a single responsibility:

- Controller handles HTTP requests and responses.
- Service contains business logic.
- Repository manages database operations.
- Module organizes related components.

This makes the code easier to understand and maintain.

#### 4. Reusability

Business logic is centralized in services and can be reused by multiple controllers or modules.

#### 5. NestJS Convention

NestJS is designed around modules, controllers, providers, and dependency injection. Following this architecture allows the project to remain consistent with official NestJS recommendations.

---

## Database Relationship

### User

```text
User
 ├─ id
 ├─ name
 ├─ email
 └─ password
```

### Post

```text
Post
 ├─ id
 ├─ title
 ├─ content
 └─ authorId
```

Relationship:

```text
User (1) ------ (N) Post
```

One user can create multiple posts.

---

## Authentication

Authentication is implemented using JWT.

Workflow:

1. User registers.
2. User logs in.
3. Server generates JWT token.
4. Client sends token in Authorization header.
5. Protected endpoints validate token using JwtAuthGuard.

Example:

```http
Authorization: Bearer <jwt-token>
```