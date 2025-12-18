const API_URL = "http://localhost:3000/api/books";
let books = [];

const table = document.getElementById("bookTable");
const form = document.getElementById("bookForm");

// 1️⃣ READ (Get books from MongoDB)
async function fetchBooks() {
  const res = await fetch(API_URL);
  books = await res.json();
  renderBooks();
}

fetchBooks();

// 2️⃣ DISPLAY
function renderBooks() {
  table.innerHTML = "";
  books.forEach((book, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.year}</td>
      <td>${book.status}</td>
      <td>
        <button class="delete" onclick="deleteBook('${book._id}')">Delete</button>
      </td>
    `;
    table.appendChild(row);
  });
}

// 3️⃣ CREATE (Save to MongoDB)
form.addEventListener("submit", async e => {
  e.preventDefault();

  const newBook = {
    title: title.value,
    author: author.value,
    year: Number(year.value),
    status: "Available"
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newBook)
  });

  form.reset();
  fetchBooks();
});

// 4️⃣ DELETE (Remove from MongoDB)
async function deleteBook(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  fetchBooks();
}
