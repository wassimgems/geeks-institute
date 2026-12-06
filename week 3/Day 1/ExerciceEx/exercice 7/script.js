

const allBooks = [
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    image: "https://covers.openlibrary.org/b/id/7984916-M.jpg",
    alreadyRead: true,
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    image: "https://covers.openlibrary.org/b/id/6979861-M.jpg",
    alreadyRead: false,
  },
];


const listBooksSection = document.querySelector(".listBooks");

for (const book of allBooks) {
  const bookDiv = document.createElement("div");

 
  const bookDetails = document.createElement("p");
  bookDetails.textContent = `${book.title} written by ${book.author}`;


  if (book.alreadyRead) {
    bookDetails.style.color = "red";
  }


  const bookImage = document.createElement("img");
  bookImage.src = book.image;
  bookImage.alt = `${book.title} cover`;
  bookImage.style.width = "100px";

  bookDiv.appendChild(bookDetails);
  bookDiv.appendChild(bookImage);
  listBooksSection.appendChild(bookDiv);
}