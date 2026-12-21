const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const searchMessage = document.getElementById("searchMessage");

const books = document.querySelectorAll(".book");

function searchBooks() {
    const searchText = searchInput.value.trim().toLowerCase();

    let foundBooks = 0;

    books.forEach(function(book) {
        const title = book.querySelector(".book-title")
            .textContent.toLowerCase();

        const author = book.querySelector(".book-author")
            .textContent.toLowerCase();

        if (title.includes(searchText) || author.includes(searchText)) {
            book.style.display = "";
            foundBooks++;
        } else {
            book.style.display = "none";
        }
    });

    if (searchText === "") {
        searchMessage.textContent = "Showing all books.";
    } else if (foundBooks > 0) {
        searchMessage.textContent = foundBooks + " book(s) found.";
    } else {
        searchMessage.textContent = "Sorry! No books found.";
    }
}

searchButton.addEventListener("click", searchBooks);

searchInput.addEventListener("input", searchBooks);