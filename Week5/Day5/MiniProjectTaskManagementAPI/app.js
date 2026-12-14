// ==========================================================
// Week 5 - Day 5 - Mini Project : Task Management API
// Express.js + JSON file storage (data/tasks.json)
// ==========================================================
const express = require("express");
const tasksRouter = require("./routes/tasks.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/tasks", tasksRouter);

// Invalid routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Errors: invalid JSON body (400), file read/write and server errors (500)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err.message);
  res.status(500).json({ message: "Internal server error", details: err.message });
});

app.listen(PORT, () => {
  console.log(`Task Management API is running on http://localhost:${PORT}`);
});
