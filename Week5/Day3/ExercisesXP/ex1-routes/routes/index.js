// Exercise 1 - routes/index.js
const express = require("express");
const router = express.Router();

// Homepage
router.get("/", (req, res) => {
  res.send("Welcome to the Homepage!");
});

// About Us page
router.get("/about", (req, res) => {
  res.send("About Us: we are learning Express.js routing.");
});

module.exports = router;
