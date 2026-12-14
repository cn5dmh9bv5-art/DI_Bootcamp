// ==========================================================
// Week 5 - Day 3 - Exercises XP (express.Router) - single file
// Ex1 on port 3000, Ex2 (todos) on port 3001, Ex3 (books) on port 3002.
// The multi-file versions are in ex1-routes/, ex2-todos/ and ex3-books/.
// Run: npm install express && node all_exercises.js
// ==========================================================
const express = require("express");

// ---------- Exercise 1: routes/index.js ----------
const indexRouter = (() => {
  const router = express.Router();

  // Homepage
  router.get("/", (req, res) => {
    res.send("Welcome to the Homepage!");
  });

  // About Us page
  router.get("/about", (req, res) => {
    res.send("About Us: we are learning Express.js routing.");
  });

  return router;
})();
const app1 = express();
app1.use("/", indexRouter);
app1.listen(3000, () => console.log("Exercise 1 running on http://localhost:3000"));

// ---------- Exercise 2: routes/todos.js ----------
const todosRouter = (() => {
  const router = express.Router();

  // Sample in-memory database for storing to-do items
  const todos = [];
  let nextId = 1;

  // Get all to-do items
  router.get("/", (req, res) => {
    res.json(todos);
  });

  // Add a new to-do item
  router.post("/", (req, res) => {
    const { title } = req.body || {};
    if (!title) {
      return res.status(400).json({ message: "title is required" });
    }
    const todo = { id: nextId++, title, completed: false };
    todos.push(todo);
    res.status(201).json(todo);
  });

  // Update a to-do item by ID
  router.put("/:id", (req, res) => {
    const todo = todos.find((t) => t.id === Number(req.params.id));
    if (!todo) {
      return res.status(404).json({ message: "To-do item not found" });
    }
    const { title, completed } = req.body || {};
    if (title !== undefined) todo.title = title;
    if (completed !== undefined) todo.completed = Boolean(completed);
    res.json(todo);
  });

  // Delete a to-do item by ID
  router.delete("/:id", (req, res) => {
    const index = todos.findIndex((t) => t.id === Number(req.params.id));
    if (index === -1) {
      return res.status(404).json({ message: "To-do item not found" });
    }
    const [deleted] = todos.splice(index, 1);
    res.json({ message: "To-do item deleted", todo: deleted });
  });

  return router;
})();
const app2 = express();
app2.use(express.json());
app2.use("/todos", todosRouter);
app2.listen(3001, () => console.log("Exercise 2 running on http://localhost:3001/todos"));

// ---------- Exercise 3: routes/books.js ----------
const booksRouter = (() => {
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

  return router;
})();
const app3 = express();
app3.use(express.json());
app3.use("/books", booksRouter);
app3.listen(3002, () => console.log("Exercise 3 running on http://localhost:3002/books"));
