//Without class

const readline = require("readline-sync");

interface Book {
  id: number;
  title: string;
  author: string;
  isBorrowed: boolean;
}

//Array to store books
let books: Book[] = [];

//Function to add books
function addBook(title: string, author: string): void {
  const exist = books.some((b) => {
    b.title.toLocaleLowerCase() === title.toLocaleLowerCase();
  });
  if (exist) {
    console.log("\nBooks Already exist! Try Another Name");
  } else {
    const newBook: Book = {
      id: books.length + 1,
      title: title,
      author: author,
      isBorrowed: false,
    };
    books.push(newBook);
    console.log("\nBook Added successfully ! ");
  }
}

//function to print all book list (borrowed,available)
function bookList(option: number): void {
  if (books.length === 0) {
    console.log("\nNo Books Added Yet ! ");
  } else {
    console.log(
      "BookID".padEnd(20) +"Title".padEnd(20) +"Author Name".padEnd(20) + "IsBorrowed"
    );
    if (option == 2) {
      books.forEach((book) => {
        console.log(
          `${String(book.id).padEnd(20)}${book.title.padEnd(20)}${book.author.padEnd(20)}${String(book.isBorrowed).padEnd(10)}`
        );
      });
    } else if (option == 3) {
      books.forEach((book) => {
        if (!book.isBorrowed) {
          console.log(
            `${String(book.id).padEnd(20)}${book.title.padEnd(20)}${book.author.padEnd(20)}${String(book.isBorrowed).padEnd(10)}`
          );
        }
      });
    } else if (option == 4) {
      books.forEach((book) => {
        if (book.isBorrowed) {
          console.log(
            `${String(book.id).padEnd(20)}${book.title.padEnd( 20 )}${book.author.padEnd(20)}${String(book.isBorrowed).padEnd(10)}`
          );
        }
      });
    }
  }
}

//function to borrow Book
function borrowBook(id: number) {
  const exist = books.find((book) => book.id === id);
  if (!exist) {
    console.log("\nId Doesn't Exist ! ");
    return;
  } else if(exist.isBorrowed===true){
    console.log("\nBook Is Not Available Now ! Try Another one ! ")
  }
  else {
    exist.isBorrowed = true;
    console.log("\nBook borrowed Successfully ! ");
  }
}

//function to receive returned book
function returned(id: number): void {
  const exist = books.find((book) => book.id === id);
  if (!exist) {
    console.log("\nId Doesn't Exist ! Maybe Book is removed by the Admin");
    return;
  } else {
    exist.isBorrowed = false;
    console.log("\nBook Added Successfully ! ");
  }
}

//Menu
function menu() {
  let exit = false;
  while (!exit) {
    console.log("\n");
    console.log("\t\t\tWelcome To StoryNest Library");
    console.log("\t\t1-Add Book");
    console.log("\t\t2-Show Book List");
    console.log("\t\t3-Show List of Books(not borrowed)");
    console.log("\t\t4-Show List of Books(borrowed)");
    console.log("\t\t5-Borrow A Book");
    console.log("\t\t6-Return Book");
    console.log("\t\t7-Exit");

    console.log("\n");

    const choice = readline.question("Choose an Option : ");

    if (choice === "1") {
      const title = readline.question("Enter Book title : ");
      const author = readline.question("Enter Author Name : ");
      addBook(title, author);
    } else if (choice === "2") {
      bookList(2);
    } else if (choice === "3") {
      bookList(3);
    } else if (choice === "4") {
      bookList(4);
    } else if (choice === "5") {
      const id = readline.questionInt("Enter the book id : ");
      borrowBook(id);
    } else if (choice === "6") {
      const id = readline.questionInt("Enter the book id : ");
      returned(id);
    } else if(choice==="7"){
      console.log(" GoodBye ! Visit Again ! ");
      exit = true;
    }else{
        console.log("Invalid choice ! Try again ");
    }
  }
}

menu();
