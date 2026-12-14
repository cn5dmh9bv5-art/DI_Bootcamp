-- Run this in the "blog" database
CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL
);

INSERT INTO posts (title, content) VALUES
  ('First post', 'Hello, this is my first blog post.'),
  ('Learning Knex', 'Knex is a SQL query builder for Node.js.');
