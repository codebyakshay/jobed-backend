# JobEd Backend API

A RESTful API for managing home service jobs — built with Express.js and TypeScript, using a JSON file as a lightweight data store.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript (strict mode)
- **Data Store**: JSON file (no external database)
- **Testing**: Jest + ts-jest + Supertest
- **Dev Tools**: Nodemon, ts-node

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm

### Installation

```bash
git clone https://github.com/codebyakshay/jobed-backend.git
cd jobed-backend
npm install
```

### Running the Server

```bash
# Development (auto-restart on file changes)
npm run dev

# Production
npm run build
npm start
```

The server starts on `http://localhost:3000` by default. Set the `PORT` environment variable to change it.

## API Documentation

### `GET /api/jobs`

Returns all jobs.

**Response `200 OK`**:

```json
{
  "data": [
    {
      "id": "job-001",
      "title": "Kitchen Sink Repair",
      "timeWindow": "9:00 AM - 11:00 AM",
      "area": "Koramangala, Bangalore",
      "status": "pending",
      "customerNote": "Leaking pipe under the kitchen sink, water pooling on the floor."
    }
  ],
  "message": "Jobs retrieved successfully"
}
```

### `POST /api/jobs/:id/complete`

Marks a job as completed by providing a completion note.

**Request Body**:

```json
{
  "note": "Fixed the leaking pipe and replaced the washer."
}
```

**Response `200 OK`** (success):

```json
{
  "data": {
    "id": "job-001",
    "title": "Kitchen Sink Repair",
    "timeWindow": "9:00 AM - 11:00 AM",
    "area": "Koramangala, Bangalore",
    "status": "completed",
    "customerNote": "Leaking pipe under the kitchen sink, water pooling on the floor.",
    "completedAt": "2024-01-15T10:30:00.000Z",
    "completionNote": "Fixed the leaking pipe and replaced the washer."
  },
  "message": "Job marked as completed"
}
```

**Error Responses**:

| Status | Condition                                                      | Body                                   |
| ------ | -------------------------------------------------------------- | -------------------------------------- |
| `400`  | Note missing, too short (< 5 chars), or too long (> 500 chars) | `{ "error": "<validation message>" }`  |
| `404`  | Job ID doesn't exist                                           | `{ "error": "Job not found" }`         |
| `409`  | Job already completed                                          | `{ "error": "Job already completed" }` |

### `GET /health`

Health check endpoint. Returns `{ "status": "OK" }`.

## Running Tests

```bash
npm test
```

The test suite includes:

- **Unit tests** — Note validator (6 tests)
- **Unit tests** — Jobs service with mocked fs (5 tests)
- **Integration tests** — API routes via Supertest (6 tests)

## Project Structure

```
jobed-backend/
├── src/
│   ├── index.ts              # Server entry point
│   ├── app.ts                # Express app config (routes, middleware, error handler)
│   ├── controllers/
│   │   └── jobs.controller.ts  # HTTP request handlers
│   ├── routes/
│   │   └── jobs.ts             # Route definitions
│   ├── services/
│   │   └── jobs.service.ts     # Business logic & data access
│   ├── validators/
│   │   └── note.validator.ts   # Input validation
│   ├── types/
│   │   └── job.ts              # TypeScript interfaces & types
│   └── data/
│       └── jobs.json           # Seed data (JSON data store)
├── __tests__/
│   ├── validators/
│   │   └── note.validator.test.ts
│   ├── services/
│   │   └── jobs.service.test.ts
│   └── routes/
│       └── jobs.test.ts
├── tsconfig.json
├── jest.config.ts
├── package.json
└── README.md
```

## Design Decisions & Trade-offs

1. **JSON file as data store**: Chose simplicity over a database — appropriate for a take-home scope; data resets on re-deploy. The service layer abstracts this away, so swapping in a real DB later is straightforward.

2. **`app.ts` / `index.ts` separation**: Splitting Express app setup from the server listener lets Supertest import the app directly without binding to a port, avoiding test conflicts.

3. **Custom validation over libraries**: Used a hand-rolled validator instead of Joi/Zod to keep dependencies minimal and demonstrate validation logic explicitly.

4. **Class-based service & controller**: Provides clear method organization and makes mocking/testing easier. Could equally be plain functions — it's a style choice at this scale.

5. **`fs` mock in tests**: Tests mock the `fs` module so they never touch real files. This makes tests fast, deterministic, and side-effect free.

6. **409 for already-completed jobs**: Used `409 Conflict` to distinguish "resource exists but can't be modified this way" from generic 400s — more semantically precise.
