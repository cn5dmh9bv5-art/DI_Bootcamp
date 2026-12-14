// Book controller
const Book = require("../models/bookModel.js");

// Read all
const getAllBooks = async (req, res, next) => {
  try {
    res.json(await Book.getAllBooks());
  } catch (error) {
    next(error);
  }
};

// Read one
const getBookById = async (req, res, next) => {
  try {
    const book = await Book.getBookById(Number(req.params.bookId));
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

// Create
const createBook = async (req, res, next) => {
  try {
    const { title, author, publishedYear } = req.body || {};
    if (!title || !author || !publishedYear) {
      return res.status(400).json({ message: "title, author and publishedYear are required" });
    }
    const book = await Book.createBook({ title, author, publishedYear: Number(publishedYear) });
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllBooks, getBookById, createBook };
