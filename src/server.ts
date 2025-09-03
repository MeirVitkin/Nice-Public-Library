import readline from "node:readline";
import { DB } from "./DB";
import { LibraryDesk } from "./services/LibraryDesk";
const db: DB = new DB();
const libraryDesk = new LibraryDesk(db);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
runTest();

function runTest() {
  rl.question(
    `Borrow a book please press 1\n Returning a book please press 2\n`,
    (answer) => {
      if (answer === "1") {
        rl.question(`What book are you searchig for?`, (Book) => {
          let foundBooks = libraryDesk.searchBook(Book);
          console.log(foundBooks);
          rl.question(`Do you want to borow this book?`, (answer) => {
            if (answer.toLowerCase() === "y") {
              rl.question(`Enter your user name:`, (userName) => {
                const user = db.dbUsers.find(
                  (user) => user.user.toLowerCase() === userName.toLowerCase()
                );
                if (user) {
                  const result = libraryDesk.borowBook(
                    user._id,
                    foundBooks[0]._id
                  );
                  console.log(result);
                  runTest();
                } else {
                  console.log(`User not found`);
                  runTest();
                }
              });
            }
          });
        });
      } else if (answer === "2") {
        rl.question(`What book are you returning?`, (bookTitle) => {
          rl.question(`Enter your user name:`, (userName) => {
            const result = libraryDesk.returnBook(userName, bookTitle);
            console.log(result);
            runTest();
          })
        })
      }
    }
  );
}
