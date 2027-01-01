# Full-Stack Calculator

A full-stack calculator application developed using React, TypeScript, and Go.

The application performs arithmetic operations through a REST API,
with a responsive user interface, input validation, error handling,
and automated tests.

## Features

- Addition, subtraction, multiplication, and division.
- Support for decimal and negative numbers.
- Client-side and server-side input validation.
- Error handling for invalid requests and division by zero.
- Responsive user interface.
- Automated tests for the frontend and backend.

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- CSS
- Vitest
- React Testing Library

### Backend

- Go
- Standard library (net/http, encoding/json)
- Go testing package

## Project Structure

```text
sezzle-calculator/
├── backend/
│   ├── calculator.go
│   ├── calculator_test.go
│   ├── main.go
│   ├── main_test.go
│   ├── go.mod
│   └── coverage-report.txt
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── App.test.tsx
│   │   ├── api.ts
│   │   ├── api.test.ts
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   └── coverage-report.txt
├── .gitignore
├── AI_PROMPTS.md
└── README.md
```

## Getting Started

### Prerequisites

The project was developed and tested using:

- Go 1.27.5
- Node.js 24.18.0
- npm 11.16.0
- Git

### Run the Backend

From the project root:

```sh
cd backend
go run .
```

The backend server starts at:

http://localhost:8080

### Run the Frontend

Open a separate terminal from the project root:

```sh
cd frontend
npm ci
npm run dev
```

Open the URL provided by Vite, normally:

http://localhost:5173

Both servers must be running to use the application.

## API Documentation

### Calculate

`POST /api/calculate`

Content-Type: application/json

### Request Example

```json
{
    "a": 10,
    "b": 5,
    "operation": "multiply"
}
```

### Supported Operations

| Operation | Value |
|-----------|-------|
| Addition | add |
| Subtraction | subtract |
| Multiplication | multiply |
| Division | divide |

### Successful Response

HTTP 200 OK

```json
{
    "result": 50
}
```

### Error Response

HTTP 400 Bad Request

```json
{
    "error": "division by zero"
}
```

### HTTP Status Codes

| Status | Description |
|--------|-------------|
| 200 | Successful calculation |
| 400 | Invalid input or calculation error |
| 405 | HTTP method not allowed |

### PowerShell Example

```powershell
Invoke-RestMethod `
    -Uri "http://localhost:8080/api/calculate" `
    -Method Post `
    -ContentType "application/json" `
    -Body '{"a":10,"b":5,"operation":"multiply"}'
```

## Testing

The tests can be executed without starting either server.

### Backend Tests

```sh
cd backend
go test -v
go test -cover
```

Generate a coverage report:

```sh
go test -coverprofile=coverage.out
go tool cover -func=coverage.out
```

### Frontend Tests

```sh
cd frontend
npm run test
npm run test:coverage
```

### Test Results

| Layer | Tests Passed | Statement Coverage |
|-------|-------------|--------------------|
| Backend | 18/18 | Approximately 92% |
| Frontend | 8/8 | 94.28% |

Coverage reports are included in the repository.

### Build the Frontend

```sh
cd frontend
npm run build
```

## Design Decisions

### Separation of Responsibilities

The arithmetic logic is separated from the HTTP handler in the
backend, allowing calculation functions to be tested independently.

The frontend separates API communication from the React component,
making both layers easier to maintain and test.

### Backend-Driven Calculations

All arithmetic operations are performed by the backend.
The frontend handles user input, validation, API communication,
and result presentation.

### Minimal Dependencies

The backend uses Go's standard library instead of an external
web framework to avoid unnecessary dependencies.

### Input Validation

The backend validates JSON structure, operand types, supported
operations, and calculation errors.

Pointer fields are used to distinguish missing operands from
valid zero values.

Client-side validation provides immediate feedback for missing
or invalid numeric inputs.

### Development Proxy

Vite forwards requests beginning with `/api` to the Go backend,
avoiding cross-origin configuration during local development.

### Testing Strategy

Backend tests use table-driven testing and httptest.

Frontend tests use mocked dependencies to evaluate API communication
and user interactions independently of the running backend.

## Limitations

- Floating-point arithmetic has inherent precision limitations.
- The application supports the four mandatory arithmetic operations.
- Calculation history is not persisted.
- The Vite proxy is configured for local development.
  A production deployment would require additional configuration.

## AI Assistance

ChatGPT was used to assist with technical
explanations, debugging, testing, and documentation.                                                          

Prompts used during development are documented in
[AI_PROMPTS.md](AI_PROMPTS.md).