//using class

const readline = require("readline-sync");

interface Book {
  id: number;
  title: string;
  author: string;
  isBorrowed: boolean;
}

class Library {
  private books: Book[] = [];

  // function to Add a new book
  addBook(title: string, author: string): void {
    const exists = this.books.some(
      (b) => b.title.toLowerCase() === title.toLowerCase()
    );
    if (exists) {
      console.log("\nBook already exists! Try another name.");
      return;
    }
    const newBook: Book = {
      id: this.books.length + 1,
      title,
      author,
      isBorrowed: false,
    };
    this.books.push(newBook);
    console.log("\nBook added successfully!");
  }

  //function to Borrow a book
  borrowBook(id: number): void {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      console.log("\nInvalid ID! No such book found.");
      return;
    }
    if (book.isBorrowed) {
      console.log("\nBook is not available now! Try another one.");
      return;
    }
    book.isBorrowed = true;
    console.log("\nBook borrowed successfully!");
  }

  //function for add Return a borrowed book
  returnBook(id: number): void {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      console.log("\nInvalid ID! Maybe the book was removed.");
      return;
    }
    book.isBorrowed = false;
    console.log("\nBook returned successfully!");
  }
  //function to Get all available (not borrowed) books
  getAvailableBooks(): Book[] {
    return this.books.filter((b) => !b.isBorrowed);
  }

  //function to Get all borrowed books
  getBorrowedBooks(): Book[] {
    return this.books.filter((b) => b.isBorrowed);
  }

  //function to Show all books 
  showBooks(list: Book[], title: string): void {
    if (list.length === 0) {
      console.log(`\nNo ${title} books found.`);
      return;
    }
    console.log("\n" + title + " Books:");
    console.log(
      "BookID".padEnd(10) +
        "Title".padEnd(20) +
        "Author Name".padEnd(20) +
        "IsBorrowed"
    );

    list.forEach((b) => {
      console.log(
        `${String(b.id).padEnd(10)}${b.title.padEnd(20)}${b.author.padEnd(20)}${String(b.isBorrowed).padEnd(10)}`
      );
    });
  }

  // Show all books
  showAllBooks(): void {
    this.showBooks(this.books, "All");
  }
}

function menu() {
  const library = new Library();
  let exit = false;

  while (!exit) {
    console.log("\n\t\tWelcome To StoryNest Library");
    console.log("\t1 - Add Book");
    console.log("\t2 - Show All Books");
    console.log("\t3 - Show Available Books");
    console.log("\t4 - Show Borrowed Books");
    console.log("\t5 - Borrow a Book");
    console.log("\t6 - Return a Book");
    console.log("\t7 - Exit\n");

    const choice = readline.question("Choose an option: ");

    switch (choice) {
      case "1":
        const title = readline.question("Enter Book Title: ");
        const author = readline.question("Enter Author Name: ");
        library.addBook(title, author);
        break;

      case "2":
        library.showAllBooks();
        break;

      case "3":
        library.showBooks(library.getAvailableBooks(), "Available");
        break;

      case "4":
        library.showBooks(library.getBorrowedBooks(), "Borrowed");
        break;

      case "5":
        const borrowId = readline.questionInt("Enter Book ID to borrow: ");
        library.borrowBook(borrowId);
        break;

      case "6":
        const returnId = readline.questionInt("Enter Book ID to return: ");
        library.returnBook(returnId);
        break;

      case "7":
        console.log("\nGoodbye! Visit again!");
        exit = true;
        break;

      default:
        console.log("\nInvalid option. Try again!");
    }
  }
}

menu();
