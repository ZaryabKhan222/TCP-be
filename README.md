# Task Assessment Backend

A NestJS monorepo application implementing a microservices architecture with TCP communication between a Gateway service and an Authentication service. Features user registration, JWT-based authentication, and protected endpoints.

##  Features

- **Microservices Architecture**: Gateway and Authentication services communicating via TCP
- **User Management**: Registration and user listing functionality
- **JWT Authentication**: Secure login with JWT tokens (1-hour expiration)
- **Protected Routes**: JWT-guarded endpoints for authenticated access
- **Database Integration**: PostgreSQL with TypeORM
- **API Documentation**: Swagger/OpenAPI integration
- **Validation**: DTO validation using class-validator
- **Error Handling**: Centralized exception filters
- **Testing**: Unit tests with Jest

## 🛠 Tech Stack

- **Framework**: NestJS 10
- **Language**: TypeScript
- **Database**: PostgreSQL with TypeORM
- **Authentication**: JWT (@nestjs/jwt)
- **Password Hashing**: bcrypt
- **Microservices**: @nestjs/microservices (TCP)
- **API Documentation**: Swagger
- **Testing**: Jest, Supertest
- **Code Quality**: ESLint, Prettier

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **PostgreSQL** (v12 or higher)
- **Git**

## 📁 Project Structure

```
task-assessment-backend/
├── apps/
│   ├── gateway/                    # Gateway service (HTTP API)
│   │   ├── src/
│   │   │   ├── auth/              # Authentication module
│   │   │   │   ├── dto/           # Data Transfer Objects
│   │   │   │   ├── guards/        # JWT authentication guard
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   └── auth.module.ts
│   │   │   ├── gateway.module.ts
│   │   │   └── main.ts            # Gateway entry point
│   │   └── test/                  # E2E tests
│   │
│   └── authentication/             # Authentication microservice
│       ├── src/
│       │   ├── user/              # User module
│       │   │   ├── dto/           # DTOs (create, login, response)
│       │   │   ├── entities/      # TypeORM entities
│       │   │   ├── user.controller.ts
│       │   │   ├── user.service.ts
│       │   │   ├── user.repository.ts
│       │   │   └── user.module.ts
│       │   ├── authentication.module.ts
│       │   └── main.ts            # Auth service entry point
│       └── test/                  # E2E tests
│
├── src/                            # Shared code
│   ├── common/                     # Common utilities
│   │   ├── dto/                   # Base DTOs
│   │   ├── filters/               # Exception filters
│   │   ├── interceptors/          # Response interceptors
│   │   └── pipes/                 # Validation pipes
│   │
│   └── core/                       # Core modules
│       ├── config/                 # Configuration files
│       │   ├── database.config.ts
│       │   └── jwt.config.ts
│       └── database/               # Database module
│
├── dist/                           # Compiled output
├── jest.config.js                  # Jest configuration
├── nest-cli.json                   # NestJS CLI configuration
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # This file
```

## ⚙️ Setup Guide

### 1. Clone the Repository

```bash
git clone <repository-url>
cd task-assessment-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE task_assessment;
```

Or using psql command line:

```bash
createdb task_assessment
```

### 4. Environment Variables

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=task_assessment

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=1h

# Gateway Configuration
GATEWAY_PORT=3000

# Authentication Microservice Configuration
AUTH_SERVICE_HOST=localhost
AUTH_SERVICE_PORT=3001
```

**Note**: Change the `JWT_SECRET` to a strong, random string in production environments.

### 5. Build the Project

```bash
npm run build
```

## 🚀 Running the Application

### Development Mode

You need to run both services simultaneously. Open two terminal windows:

**Terminal 1 - Authentication Service:**
```bash
npm run start:auth
```

**Terminal 2 - Gateway Service:**
```bash
npm run start:gateway
```

The services will start on:
- **Gateway**: http://localhost:3000
- **Authentication Microservice**: TCP on port 3001
- **Swagger Documentation**: http://localhost:3000/api

### Production Mode

```bash
# Build first
npm run build

# Start gateway (which connects to auth service)
npm run start:prod
```

### Other Available Commands

```bash
# Start gateway only (watch mode)
npm run start:gateway

# Start authentication service only (watch mode)
npm run start:auth

# Start in debug mode
npm run start:debug

# Format code
npm run format

# Lint code
npm run lint
```

## 🧪 Testing

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Run Tests with Coverage

```bash
npm run test:cov
```

### Run Specific Test Files

```bash
# User service tests
npm test -- user.service.spec.ts

# Auth controller tests
npm test -- auth.controller.spec.ts

# JWT guard tests
npm test -- jwt-auth.guard.spec.ts
```

### Run E2E Tests

```bash
npm run test:e2e
```

## 📡 API Endpoints

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "jwt-token-here",
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### Get All Users (Protected)
```http
GET /auth/users
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

## 🏗 Architecture Overview

### Microservices Communication

```
┌─────────────┐         TCP          ┌──────────────────┐
│   Gateway   │ ◄──────────────────► │  Authentication  │
│  (HTTP API) │   Port 3001          │   Microservice   │
└─────────────┘                       └──────────────────┘
      │                                        │
      │                                        │
      ▼                                        ▼
┌─────────────┐                       ┌─────────────┐
│   Clients   │                       │ PostgreSQL  │
│  (Frontend) │                       │  Database   │
└─────────────┘                       └─────────────┘
```

### Request Flow

1. **Client** sends HTTP request to **Gateway** (port 3000)
2. **Gateway** validates request and forwards to **Authentication Service** via TCP
3. **Authentication Service** processes business logic and database operations
4. **Authentication Service** returns response to **Gateway** via TCP
5. **Gateway** formats and returns HTTP response to **Client**

### MVC Pattern

Each feature follows the MVC pattern:
- **Controller**: Handles HTTP requests/responses (Gateway) or TCP messages (Auth Service)
- **Service**: Contains business logic
- **Repository**: Handles database operations

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds of 10
- **JWT Tokens**: Secure token-based authentication
- **Token Expiration**: 1-hour token lifetime
- **Protected Routes**: JWT guard for sensitive endpoints
- **Input Validation**: DTO validation using class-validator
- **Error Handling**: Centralized exception filters

## 📝 Code Quality

### Linting

```bash
npm run lint
```

### Formatting

```bash
npm run format
```

## 🐛 Troubleshooting

### Database Connection Issues

- Ensure PostgreSQL is running
- Verify database credentials in `.env`
- Check if database exists: `psql -l | grep task_assessment`

### Port Already in Use

- Change `GATEWAY_PORT` or `AUTH_SERVICE_PORT` in `.env`
- Kill process using the port: `lsof -ti:3000 | xargs kill`

### Microservice Connection Failed

- Ensure Authentication service is running before Gateway
- Verify `AUTH_SERVICE_HOST` and `AUTH_SERVICE_PORT` in `.env`
- Check firewall settings

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [JWT Best Practices](https://jwt.io/introduction)
- [Swagger/OpenAPI](https://swagger.io/)

## 📄 License

This project is part of a task assessment.

## 👤 Author

Task Assessment Backend - Full Stack Application

---

**Note**: Remember to change default credentials and JWT secret in production environments!

