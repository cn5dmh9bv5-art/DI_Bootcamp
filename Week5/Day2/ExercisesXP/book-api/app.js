// Exercise 2: Basic CRUD API with Express.js
const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

const books = [
  { id: 1, title: "1984", author: "George Orwell", publishedYear: 1949 },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", publishedYear: 1960 },
  { id: 3, title: "The Hobbit", author: "J.R.R. Tolkien", publishedYear: 1937 },
];

// Read all
app.get("/api/books", (req, res) => {
  res.json(books);
});

// Read one
app.get("/api/books/:bookId", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.bookId));
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.status(200).json(book);
});

// Create
app.post("/api/books", (req, res) => {
  const { title, author, publishedYear } = req.body || {};
  if (!title || !author || !publishedYear) {
    return res.status(400).json({ message: "title, author and publishedYear are required" });
  }
  const newId = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;
  const newBook = { id: newId, title, author, publishedYear };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.listen(PORT, () => {
  console.log(`Book API is running on http://localhost:${PORT}`);
});
