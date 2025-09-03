import { DB } from "../DB";

export class LibraryDesk {
  db: DB;
  MAX_BOROWED_BOOKS: number = 1;
  constructor(db: DB) {
    this.db = db;
  }
  searchBook(title: string) {
    return this.db.dbBooks.filter((book) =>
      book.title.toLowerCase().includes(title.toLowerCase())
    );
  }

    listAvailableBooks() {
    return this.db.dbBooks.filter((book) => book.currentlyBorrowed.length <  book.copies);
    }

    borowBook(userId: string, bookId: string) {
        const user = this.db.dbUsers.find((user) => user._id === userId);
        const book = this.db.dbBooks.find((book) => book._id === bookId);
        if (user && book) {
            if(user.borowedBooks.length >= this.MAX_BOROWED_BOOKS){
                return `User ${user.user} has reached the maximum borowed books limit`;
            }
        if(user.borowedBooks.includes(bookId)){
            return `User ${user.user} has already borowed the book ${book.title}`;
        }
            if (book.currentlyBorrowed.length < book.copies) {
                book.currentlyBorrowed.push(userId);
                user.borowedBooks.push(bookId);
                return `Book ${book.title} by${book.outhor} borowed by ${user.user}`;
            } else {
                return `No copies available for ${bookId}`;
            }
        } else {
            return `User or Book not found`;
        }
    }

    returnBook(userName: string, bookTitle: string) {
        const user = this.db.dbUsers.find((user) => user.user.toLowerCase() === userName.toLowerCase());
        const book = this.db.dbBooks.find((book) => book.title.toLowerCase() === bookTitle.toLowerCase());
        if (user && book) {
            if (!user.borowedBooks.includes(book._id)) { return `User ${user.user} has not borowed the book ${book.title} by ${book.outhor}`;}
            user.borowedBooks = user.borowedBooks.filter((id) => id !== book._id);
            book.currentlyBorrowed = book.currentlyBorrowed.filter((id) => id !== user._id);
            return `Book ${book.outhor} returned by ${user.user}`;
        }else{
            return `User or Book not found`;
        }
    }
}
