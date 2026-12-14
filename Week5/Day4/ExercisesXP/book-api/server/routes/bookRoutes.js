// Book routes
const express = require("express");
const controller = require("../controllers/bookController.js");

const router = express.Router();

router.get("/", controller.getAllBooks);
router.get("/:bookId", controller.getBookById);
router.post("/", controller.createBook);

module.exports = router;
