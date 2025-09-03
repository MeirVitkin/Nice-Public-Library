import { Book } from "../models/Book";
import { User } from "../models/User";

export class DB {
  dbUsers: User[] = [];
  dbBooks: Book[] = [];
  names: string[] = ["Meir", "David", "Yehuda", "Sara", "Talya", "Hila", "Jonatan", "Yael", "Israel", "Ruth"];
  titles: string[] = ["William Shakespeare", "Jane Austen", "Stephen King", "J. K. Rowling", "Jane Austen", "Mark Twain", "Charles Dickens", "Ernest Hemingway", "F. Scott Fitzgerald", "George Orwell"];
  constructor() {
    this.insertUsers();
    this.insertBooks();
  }

  insertUsers() {
    for (let i = 0; i < 10; i++) {
      const user: User = new User(`${this.names[i]}`, `${this.names[i]}.example@gmail.com`);
      this.dbUsers.push(user);
    }
  }

  insertBooks() {
    for (let i = 0; i < 10; i++) {
      const book: Book = new Book(`Book${i}`, `${this.titles[i]}`, 5);
      this.dbBooks.push(book);
    }
  }
}
