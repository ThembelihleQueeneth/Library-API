# Library API

A RESTful API for managing a library system with authors and books. Built with TypeScript, Express, and modern best practices.

## Features

- ✅ **CRUD Operations** for Authors and Books
- ✅ **Request Validation** using Zod schemas
- ✅ **Service Layer Architecture** for clean separation of concerns
- ✅ **JSON File Persistence** - data persists between restarts
- ✅ **Advanced Filtering** - search, sort, and paginate results
- ✅ **Testing Infrastructure** with Jest and Supertest
- ✅ **TypeScript** for type safety

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ThembelihleQueeneth/Library-API.git
cd Library-API

# Install dependencies
npm install

# Build the project
npm run build

# Start the development server
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authors

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/authors` | Create a new author |
| GET | `/authors` | List all authors (with pagination) |
| GET | `/authors/:id` | Get author by ID |
| PUT | `/authors/:id` | Update author |
| DELETE | `/authors/:id` | Delete author (cascades to books) |
| GET | `/authors/:id/books` | Get all books by author |

### Books

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/books` | Create a new book |
| GET | `/books` | List all books (with pagination) |
| GET | `/books/:id` | Get book by ID |
| PUT | `/books/:id` | Update book |
| DELETE | `/books/:id` | Delete book |

## Usage Examples

### Create an Author

```bash
curl -X POST http://localhost:3000/authors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "J.K. Rowling",
    "birthYear": 1965,
    "bio": "British author, best known for Harry Potter series"
  }'
```

### Create a Book

```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Harry Potter and the Philosopher'\''s Stone",
    "authorId": 1,
    "year": 1997,
    "description": "First book in the Harry Potter series",
    "isbn": "978-0747532699"
  }'
```

### List Books with Filtering

```bash
# Search by title
GET /books?title=harry

# Filter by author name
GET /books?author=rowling

# Filter by year
GET /books?year=1997

# Search in title and description
GET /books?q=potter

# Sort and paginate
GET /books?sort=year&order=desc&page=1&limit=10
```

## Data Models

### Author

```typescript
{
  id: number;
  name: string;
  bio?: string;
  birthYear?: number;
}
```

### Book

```typescript
{
  id: number;
  title: string;
  authorId: number;
  description?: string;
  year?: number;
  isbn?: string;
}
```

## Project Structure

```
Library-API/
├── src/
│   ├── controllers/      # Request handlers
│   ├── services/         # Business logic
│   ├── routes/           # API routes
│   ├── middleware/       # Validation & error handling
│   ├── models/           # TypeScript interfaces
│   ├── schemas/          # Zod validation schemas
│   ├── utils/            # Database & utilities
│   ├── app.ts           # Express app configuration
│   └── server.ts        # Server entry point
├── tests/               # Jest tests
├── data/                # JSON database file
└── dist/                # Compiled JavaScript
```

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production server
- `npm test` - Run test suite

## Technologies

- **TypeScript** - Type-safe JavaScript
- **Express** - Web framework
- **Zod** - Schema validation
- **Jest** - Testing framework
- **Supertest** - HTTP testing

## License

MIT

## Author

Thembelihle Queeneth
