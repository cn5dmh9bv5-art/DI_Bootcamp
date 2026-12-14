// Exercise 3 - app.js
const express = require("express");
const booksRouter = require("./routes/books.js");

const app = express();
const PORT = 3000;

app.use(express.json());

// Mount the router on /books
app.use("/books", booksRouter);

app.listen(PORT, () => {
  console.log(`Books API is running on http://localhost:${PORT}`);
});
