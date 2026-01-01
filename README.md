# Public Library Management System

A TypeScript-based command-line application for managing a public library's book borrowing and returning system.

## Features

-   **Search**: Find books by title.
-   **Borrowing Logic**:
    -   Availability checking (copies management).
    -   User borrowing limits (Max 1 book per user).
    -   Duplicate check (Cannot borrow the same book twice).
-   **Inventory**: Manage book copies and tracking.
-   **User History**: Track borrowed books per user.

## Architecture

The system is built with a separation of concerns between Data (DB), Logic (Service), and Models.

```mermaid
classDiagram
    class DB {
        +User[] dbUsers
        +Book[] dbBooks
        +insertUsers()
        +insertBooks()
    }

    class LibraryDesk {
        +DB db
        +searchBook(title: string)
        +listAvailableBooks()
        +borowBook(userId: string, bookId: string)
        +returnBook(userName: string, bookTitle: string)
    }

    class User {
        +string _id
        +string user
        +string email
        +boolean isActive
        +string[] borowedBooks
    }

    class Book {
        +string _id
        +string title
        +string outhor
        +number copies
        +string[] currentlyBorrowed
    }

    LibraryDesk --> DB : uses
    DB *-- User : contains
    DB *-- Book : contains
    User .. Book : relates via ID arrays
```

## Workflows

### Borrowing a Book

```mermaid
sequenceDiagram
    participant CLI as Server/User
    participant Desk as LibraryDesk
    participant DB as Database

    CLI->>Desk: searchBook(title)
    Desk->>DB: filter dbBooks
    DB-->>Desk: Found Books
    Desk-->>CLI: Book List

    CLI->>Desk: borowBook(userId, bookId)
    Desk->>DB: find User & Book
    
    alt User or Book not found
        Desk-->>CLI: Error Message
    else Valid Request
        alt Limit Reached OR Already Borrowed
             Desk-->>CLI: Error Message
        else Copies Available
            Desk->>DB: Update Book (add userId)
            Desk->>DB: Update User (add bookId)
            Desk-->>CLI: Success Message
        else No Copies
             Desk-->>CLI: No copies available
        end
    end
```

### Returning a Book

```mermaid
sequenceDiagram
    participant CLI as Server/User
    participant Desk as LibraryDesk
    participant DB as Database

    CLI->>Desk: returnBook(userName, bookTitle)
    Desk->>DB: find User & Book
    
    alt User or Book not found
        Desk-->>CLI: Error Message
    else Valid Request
        alt Book not borrowed by User
             Desk-->>CLI: Error Not Borrowed
        else Success
            Desk->>DB: Update User (remove bookId)
            Desk->>DB: Update Book (remove userId)
            Desk-->>CLI: Success Message
        end
    end
```

## Project Structure

```
src/
├── DB/
│   └── index.ts          # In-memory database with initial seed data
├── models/
│   ├── Book.ts           # Book class definition
│   ├── User.ts           # User class definition
│   └── BorrowingCard.ts  # (Definition available for future expansion)
├── services/
│   └── LibraryDesk.ts    # Main business logic service
├── types/
│   └── index.ts          # Type definitions
└── server.ts             # CLI entry point and main loop
```

## Installation

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```

## Usage

### Development

Run with hot-reload via nodemon:

```bash
npm run dev
```

### Production

Build and start:

```bash
npm run build
npm start
```

### Interactive CLI

Once running, the application accepts input via the console:

1.  **Press 1** to Borrow:
    -   Enter search query for a book.
    -   Confirm selection.
    -   Enter username (e.g., "Meir", "David", etc. - see `DB/index.ts` for valid names).
2.  **Press 2** to Return:
    -   Enter the exact title of the book.
    -   Enter username.

## Tech Stack

-   **Runtime**: Node.js
-   **Language**: TypeScript
-   **Dependencies**: `express` (web server capability), `mongoose` (data modeling), `dotenv`. Use `ts-node` for development execution.
