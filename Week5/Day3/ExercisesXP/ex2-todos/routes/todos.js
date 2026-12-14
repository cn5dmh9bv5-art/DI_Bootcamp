// Exercise 2 - routes/todos.js
const express = require("express");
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

module.exports = router;
