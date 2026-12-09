const BASE_URL = 
`https://matthew-dean-brown.github.io/lifechoices_api/`;
const TODAY = new Date("2026-12-01");

// Fetch the complete API data
async function fetchData() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

async function buildArraysFromApi() {
  try {
    const data = await fetchData();

    const books = data.books;
    const members = data.members;
    const loans = data.loans;

    // 1. Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
    const bookTitlesAndGenres = [];
    books.forEach((book) => {
      bookTitlesAndGenres.push({
        title: book.title,
        genre: book.genre,
      });
    });
    console.log("1. Books ({ title, genre }):", bookTitlesAndGenres);

    // 2. Use map() to build an array of member full names
    const memberFullNames = members.map(
      (member) => `${member.firstName} ${member.lastName}`
    );
    console.log("2. Member full names:", memberFullNames);

    // 3. Build an array of all the genres, with no duplicates
    const uniqueGenres = [];
    books.forEach((book) => {
      if (!uniqueGenres.includes(book.genre)) {
        uniqueGenres.push(book.genre);
      }
    });
    console.log("3. Unique genres:", uniqueGenres);

    // 4. Build an array of the books that are out of stock (available is 0)
    const outOfStockBooks = books.filter((book) => book.available === 0);
    console.log("4. Out of stock books:", outOfStockBooks);

    // 5. Build an array of overdue loans: not yet returned and due before today (1 December 2026)
    // the field is called "due" (not dueDate), and returned is null if not returned yet
    const overdueLoans = loans.filter((loan) => {
      const notReturned = loan.returned === null;
      const dueBeforeToday = new Date(loan.due) < TODAY;
      return notReturned && dueBeforeToday;
    });
    console.log("5. Overdue loans:", overdueLoans);

    // 6. Combine the members and loans to build an array of { name, totalLoans } objects
    const memberLoanSummary = members.map((member) => {
      const totalLoans = loans.filter(
        (loan) => loan.memberId === member.id
      ).length;

      return {
        name: `${member.firstName} ${member.lastName}`,
        totalLoans: totalLoans,
      };
    });
    console.log("6. Member loan summary ({ name, totalLoans }):", memberLoanSummary);

    // BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page
    // "document" only exists in a browser, so we check first (stops a crash in Node)
    if (typeof document !== "undefined") {
      const output = document.getElementById("output");
      if (output) {
        output.innerHTML = `
          <h2>Member Loan Summary</h2>
          <ul>
            ${memberLoanSummary
              .map((item) => `<li>${item.name}: ${item.totalLoans} loan(s)</li>`)
              .join("")}
          </ul>
        `;
      }
    }
  } catch (error) {
    console.error("Error building arrays from API:", error);
  }
}

buildArraysFromApi();