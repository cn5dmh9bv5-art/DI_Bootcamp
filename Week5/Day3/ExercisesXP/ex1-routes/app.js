// Exercise 1 - app.js
const express = require("express");
const indexRouter = require("./routes/index.js");

const app = express();
const PORT = 3000;

// Mount the router
app.use("/", indexRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
