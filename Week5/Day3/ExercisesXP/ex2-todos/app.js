// Exercise 2 - app.js
const express = require("express");
const todosRouter = require("./routes/todos.js");

const app = express();
const PORT = 3000;

app.use(express.json());

// Mount the router on /todos
app.use("/todos", todosRouter);

app.listen(PORT, () => {
  console.log(`To-do API is running on http://localhost:${PORT}`);
});
