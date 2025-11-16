# Public Library Management System

A TypeScript-based command-line application for managing a public library's book borrowing and returning system.

## Features

- Search for books by title
- Borrow books with availability checking
- Return borrowed books
- Track user borrowing history
- Manage book inventory with multiple copies
- Enforce borrowing limits per user

## Project Structure

```
src/
├── DB/
│   └── index.ts          # In-memory database with sample data
├── models/
│   ├── Book.ts           # Book entity model
│   ├── User.ts           # User entity model
│   └── BorrowingCard.ts  # Borrowing record model
├── services/
│   └── LibraryDesk.ts    # Core library operations
├── types/
│   └── index.ts          # TypeScript type definitions
└── server.ts             # Main application entry point
```

## Models

### Book
- `_id`: Unique identifier
- `title`: Book title
- `outhor`: Author name
- `copies`: Number of available copies
- `currentlyBorrowed`: Array of user IDs who borrowed the book

### User
- `_id`: Unique identifier
- `user`: Username
- `email`: User email address
- `isActive`: Account status
- `borowedBooks`: Array of borrowed book IDs

### BorrowingCard
- `userId`: ID of the user who borrowed
- `bookId`: ID of the borrowed book
- `isReturned`: Return status
- `borrowDate`: Date of borrowing

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Public Library"
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Development Mode

Run the application with hot-reload:
```bash
npm run dev
```

### Production Mode

1. Build the project:
```bash
npm run build
```

2. Start the application:
```bash
npm start
```

### Clean Build

Remove the compiled files:
```bash
npm run clean
```

## How to Use

When you run the application, you'll see a menu with two options:

1. **Borrow a book (press 1)**
   - Search for a book by title
   - Choose to borrow if available
   - Enter your username to complete the borrowing

2. **Return a book (press 2)**
   - Enter the book title you're returning
   - Enter your username to confirm the return

## Sample Data

The application comes pre-loaded with:
- 10 users (Meir, David, Yehuda, Sara, Talya, Hila, Jonatan, Yael, Israel, Ruth)
- 10 books with authors including William Shakespeare, Jane Austen, Stephen King, J.K. Rowling, and more
- Each book has 5 copies available

## Business Rules

- Users can borrow a maximum of 1 book at a time (configurable in [LibraryDesk.ts](src/services/LibraryDesk.ts))
- Users cannot borrow the same book twice simultaneously
- Books can only be borrowed if copies are available
- Users must return books before borrowing new ones (if at limit)

## Technologies Used

- **TypeScript**: Type-safe JavaScript
- **Node.js**: JavaScript runtime
- **Express**: Web framework (dependency listed)
- **Mongoose**: MongoDB object modeling (listed but not currently implemented)
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management

## Development Dependencies

- `@types/node`: TypeScript definitions for Node.js
- `@types/express`: TypeScript definitions for Express
- `@types/cors`: TypeScript definitions for CORS
- `ts-node`: TypeScript execution engine
- `nodemon`: Development server with auto-restart
- `typescript`: TypeScript compiler

## Configuration

TypeScript configuration is defined in `tsconfig.json`:
- Target: ES2020
- Module: CommonJS
- Strict mode enabled
- Source maps generated
- Output directory: `./dist`

## Future Enhancements

- Integration with MongoDB database (currently uses in-memory storage)
- RESTful API endpoints using Express
- Due date tracking and overdue notifications
- Fine calculation for late returns
- Book reservation system
- User authentication and authorization
- Advanced search filters (by author, genre, ISBN)

## License

ISC

## Author

[Your Name]
