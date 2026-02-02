# 📚 Book Management API

A full-fledged RESTful CRUD API for managing books, built with **Node.js**, **TypeScript**, **Express.js**, and **MongoDB**. This project demonstrates proper **Object-Oriented Programming (OOP)** principles with a clean **Controller → Service → Repository** architecture.

## ✨ Features

### Core CRUD Operations
- **Create** - Add new books to the collection
- **Read** - Get single book or list all books
- **Update** - Modify existing book details
- **Delete** - Remove books from the collection

### Advanced Features
- 🔍 **Search** - Full-text search across title, author, and description
- 🎯 **Filter** - Filter by genre, author, price range, stock status
- ↕️ **Sorting** - Sort by any field (title, author, price, publishedYear)
- 📄 **Pagination** - Configurable page size with metadata
- ✅ **Validation** - Request validation with detailed error messages
- 🛡️ **Error Handling** - Centralized error handling with proper HTTP status codes
- 🔐 **Authentication** - JWT-based authentication system

## 🏗️ Architecture

```
src/
├── config/          # Database configuration
├── interfaces/      # TypeScript interfaces & types
├── models/          # Mongoose schemas & models
├── repositories/    # Data access layer (OOP pattern)
├── services/        # Business logic layer
├── controllers/     # Request handlers
├── middlewares/     # Auth, validation, error handling
├── routes/          # Express route definitions
├── utils/           # Utility classes (ApiError, ApiResponse)
├── app.ts           # Express application class
└── server.ts        # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd SESD-WORKSHOP-1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   # Create .env file
   cp .env.example .env
   
   # Edit with your values
   PORT=8080
   MONGODB_URI=mongodb://localhost:27017/bookstore
   JWT_SECRET=your-secret-key
   JWT_EXPIRES_IN=7d
   ```

4. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm run build
   npm start
   ```

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login and get JWT token |

### Books (Protected - Requires JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books (with pagination, search, filter, sort) |
| GET | `/api/books/:id` | Get single book by ID |
| POST | `/api/books` | Create new book |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |
| GET | `/api/books/genre/:genre` | Get books by genre |
| GET | `/api/books/author/:author` | Get books by author |

### Query Parameters for GET /api/books
| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 10, max: 100) |
| `search` | string | Search in title, author, description |
| `genre` | string | Filter by genre |
| `author` | string | Filter by author |
| `minPrice` | number | Minimum price filter |
| `maxPrice` | number | Maximum price filter |
| `inStock` | boolean | Filter by availability |
| `sortBy` | string | Field to sort by |
| `order` | asc/desc | Sort order |

## 📖 Usage Examples

### Register User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Book
```bash
curl -X POST http://localhost:8080/api/books \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0743273565",
    "genre": "Fiction",
    "publishedYear": 1925,
    "pages": 180,
    "price": 9.99,
    "description": "A classic American novel"
  }'
```

### Get Books with Search & Pagination
```bash
curl "http://localhost:8080/api/books?page=1&limit=5&search=gatsby&sortBy=title&order=asc" \
  -H "Authorization: Bearer <YOUR_TOKEN>"
```

## 📋 Book Schema

```javascript
{
  title: string,        // Required, max 200 chars
  author: string,       // Required, max 100 chars
  isbn: string,         // Required, unique
  genre: string,        // Required, enum values
  publishedYear: number,// Required, 1000-current year
  pages: number,        // Optional, min 1
  description: string,  // Optional, max 2000 chars
  price: number,        // Required, min 0
  inStock: boolean,     // Default: true
  createdBy: ObjectId,  // User reference
  createdAt: Date,
  updatedAt: Date
}
```

### Valid Genres
Fiction, Non-Fiction, Mystery, Thriller, Romance, Science Fiction, Fantasy, Biography, History, Self-Help, Technical, Other

## 🔧 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Start production server |

## 🛡️ Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    { "field": "title", "message": "Title is required" }
  ]
}
```

## 📝 License

ISC

## 👤 Author

SESD Workshop Assignment
