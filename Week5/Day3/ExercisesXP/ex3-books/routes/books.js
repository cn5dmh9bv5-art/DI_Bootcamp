// Exercise 3 - routes/books.js
const express = require("express");
const router = express.Router();

// Sample in-memory database for storing books
const books = [];
let nextId = 1;

// Get all books
router.get("/", (req, res) => {
  res.json(books);
});

// Add a new book
router.post("/", (req, res) => {
  const { title, author } = req.body || {};
  if (!title || !author) {
    return res.status(400).json({ message: "title and author are required" });
  }
  const book = { id: nextId++, title, author };
  books.push(book);
  res.status(201).json(book);
});

// Update a book by ID
router.put("/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  const { title, author } = req.body || {};
  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  res.json(book);
});

// Delete a book by ID
router.delete("/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }
  const [deleted] = books.splice(index, 1);
  res.json({ message: "Book deleted", book: deleted });
});

module.exports = router;
