// Exercise 1: Building a RESTful API for a blog
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Simulated database
let posts = [
  { id: 1, title: "First post", content: "Hello, this is my first blog post." },
  { id: 2, title: "Learning Express", content: "Express makes building APIs easy." },
];
let nextId = 3;

// GET /posts - all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// GET /posts/:id - one post
app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json(post);
});

// POST /posts - create a post
app.post("/posts", (req, res) => {
  const { title, content } = req.body || {};
  if (!title || !content) {
    return res.status(400).json({ message: "title and content are required" });
  }
  const newPost = { id: nextId++, title, content };
  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT /posts/:id - update a post
app.put("/posts/:id", (req, res) => {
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
app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }
  const [deletedPost] = posts.splice(index, 1);
  res.json({ message: "Post deleted", post: deletedPost });
});

// Invalid routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Errors: invalid JSON body (400) and server errors (500)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Blog API is running on http://localhost:${PORT}`);
});
