// Exercise 2: Basic CRUD API for books with a PostgreSQL database (Knex)
require("dotenv").config();
const express = require("express");
const bookRoutes = require("./server/routes/bookRoutes.js");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/books", bookRoutes);

// Invalid routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Server errors
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err.message);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Book API is running on http://localhost:${PORT}`);
});
