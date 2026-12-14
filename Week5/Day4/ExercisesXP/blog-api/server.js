// Exercise 1: RESTful blog API with a PostgreSQL database (Knex)
require("dotenv").config();
const express = require("express");
const postRoutes = require("./server/routes/postRoutes.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/posts", postRoutes);

// Invalid routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Errors: invalid JSON (400) and server errors (500)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err.message);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Blog API is running on http://localhost:${PORT}`);
});
