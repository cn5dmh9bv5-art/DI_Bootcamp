// ==========================================================
// Week 5 - Day 2 - Exercises XP (Express)
// Single-file version of the 3 exercises, each on its own port.
// The multi-file versions are in blog-api/, book-api/ and crud-api/.
// Run: npm install express axios && node all_exercises.js
// ==========================================================
const express = require("express");
const axios = require("axios");


// ==========================================================
// Exercise 1: Building a RESTful API (blog-api) - port 3000
// ==========================================================
const blogApp = express();
blogApp.use(express.json());

let posts = [
  { id: 1, title: "First post", content: "Hello, this is my first blog post." },
  { id: 2, title: "Learning Express", content: "Express makes building APIs easy." },
];
let nextPostId = 3;

// GET /posts - all posts
blogApp.get("/posts", (req, res) => {
  res.json(posts);
});

// GET /posts/:id - one post
blogApp.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json(post);
});

// POST /posts - create a post
blogApp.post("/posts", (req, res) => {
  const { title, content } = req.body || {};
  if (!title || !content) {
    return res.status(400).json({ message: "title and content are required" });
  }
  const newPost = { id: nextPostId++, title, content };
  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT /posts/:id - update a post
blogApp.put("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  const { title, content } = req.body || {};
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  res.json(post);
});

// DELETE /posts/:id - delete a post
blogApp.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }
  const [deletedPost] = posts.splice(index, 1);
  res.json({ message: "Post deleted", post: deletedPost });
});

// Invalid routes
blogApp.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Errors: invalid JSON body (400) and server errors (500)
blogApp.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

blogApp.listen(3000, () => {
  console.log("Exercise 1 - Blog API is running on http://localhost:3000");
});


// ==========================================================
// Exercise 2: Basic CRUD API with Express.js (book-api) - port 5000
// ==========================================================
const bookApp = express();
bookApp.use(express.json());

const books = [
  { id: 1, title: "1984", author: "George Orwell", publishedYear: 1949 },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", publishedYear: 1960 },
  { id: 3, title: "The Hobbit", author: "J.R.R. Tolkien", publishedYear: 1937 },
];

// Read all
bookApp.get("/api/books", (req, res) => {
  res.json(books);
});

// Read one
bookApp.get("/api/books/:bookId", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.bookId));
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.status(200).json(book);
});

// Create
bookApp.post("/api/books", (req, res) => {
  const { title, author, publishedYear } = req.body || {};
  if (!title || !author || !publishedYear) {
    return res.status(400).json({ message: "title, author and publishedYear are required" });
  }
  const newId = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;
  const newBook = { id: newId, title, author, publishedYear };
  books.push(newBook);
  res.status(201).json(newBook);
});

bookApp.listen(5000, () => {
  console.log("Exercise 2 - Book API is running on http://localhost:5000");
});


// ==========================================================
// Exercise 3: Express + Axios with a data module (crud-api) - port 5001
// (port 5001 here because 5000 is used by exercise 2 in this single file;
//  in crud-api/app.js it runs on port 5000 as asked)
// ==========================================================

// data/dataService.js
const dataService = {
  async fetchPosts() {
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
    return response.data;
  },
};

// app.js
const crudApp = express();

crudApp.get("/api/posts", async (req, res) => {
  try {
    const data = await dataService.fetchPosts();
    console.log(`Data successfully retrieved: ${data.length} posts sent as response.`);
    res.json(data);
  } catch (error) {
    console.error("Error while fetching posts:", error.message);
    res.status(500).json({ message: "Could not fetch posts" });
  }
});

crudApp.listen(5001, () => {
  console.log("Exercise 3 - CRUD API is running on http://localhost:5001");
});
