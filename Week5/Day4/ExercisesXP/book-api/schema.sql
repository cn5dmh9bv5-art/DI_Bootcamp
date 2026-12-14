-- Run this in the "library" database
CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  published_year INTEGER NOT NULL
);

INSERT INTO books (title, author, published_year) VALUES
  ('1984', 'George Orwell', 1949),
  ('To Kill a Mockingbird', 'Harper Lee', 1960),
  ('The Hobbit', 'J.R.R. Tolkien', 1937);
