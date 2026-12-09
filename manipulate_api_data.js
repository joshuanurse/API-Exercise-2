const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// gets the data and makes sure the request worked
async function getData(path) {
  let res = await fetch(BASE_URL + (path || ""));

  if (!res.ok) {
    throw new Error("Request failed with status " + res.status);
  }

  return res.json();
}

async function main() {
  try {
    // TODO: Fetch all books and use filter() to keep only the Fantasy books
    let bookData = await getData();
    let books = bookData.books;

    let fantasyBooks = books.filter(function (book) {
      return book.genre === "Fantasy";
    });
    console.log("Fantasy books:", fantasyBooks);

    // TODO: Use sort() to order the books by rating, highest first
    // copying the array first so sort doesn't change the original
    let sortedBooks = [...books].sort(function (a, b) {
      return b.rating - a.rating;
    });
    console.log("Books sorted by rating:", sortedBooks);

    // TODO: Use find() to get the first book published before 1950
    let oldBook = books.find(function (book) {
      return book.year < 1950;
    });
    console.log(`First book before 1950: ${oldBook.title} (${oldBook.year})`);

    // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
    let totalPages = books.reduce(function (total, book) {
      return total + book.pages;
    }, 0);
    let averagePages = (totalPages / books.length).toFixed(1);
    console.log("Average pages:", averagePages);

    // TODO: Fetch the authors and add an authorName property to each book using its authorId
    let authorData = await getData();
    let authors = authorData.authors;

    let booksWithAuthors = books.map(function (book) {
      let author = authors.find(function (a) {
        return a.id === book.authorId;
      });
      return { ...book, authorName: author.name };
    });
    console.log("Books with author names:", booksWithAuthors);

    // TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
    // on a real api this would be getData("authors/6")
    // this api is one json file, so i find author 6 in the list instead
    let author6 = authors.find(function (a) {
      return a.id === 6;
    });

    let author6Books = books.filter(function (book) {
      return book.authorId === author6.id;
    });

    console.log("Books written by " + author6.name + ":");
    author6Books.forEach(function (book) {
      console.log("- " + book.title);
    });

    // TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
    // on a real api this would be getData("loans?memberId=1")
    // github pages ignores the query string and sends everything,
    // so i filter by memberId myself
    let loanData = await getData("?memberId=1");

    let memberLoans = loanData.loans.filter(function (loan) {
      return loan.memberId === 1;
    });
    console.log("Member 1 has borrowed " + memberLoans.length + " books");
  } catch (error) {
    console.error("Sorry, something went wrong loading the data.");
    console.error("Details:", error.message);
  }
}

main();