// Book model: all the database queries for the books table
const db = require("../config/db.js");

// published_year (database) is returned as publishedYear (API)
const COLUMNS = ["id", "title", "author", "published_year as publishedYear"];

const getAllBooks = () => db("books").select(COLUMNS).orderBy("id");

const getBookById = (id) => db("books").select(COLUMNS).where({ id }).first();

const createBook = async ({ title, author, publishedYear }) => {
  const [book] = await db("books")
    .insert({ title, author, published_year: publishedYear })
    .returning(COLUMNS);
  return book;
};

module.exports = { getAllBooks, getBookById, createBook };
