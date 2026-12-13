-- ==========================================================
-- Week 4 - Day 3 - Exercises XP : Items and customers
-- ==========================================================

-- Create the database (run this first, then connect to it)
-- CREATE DATABASE public;

-- ----------------------------------------------------------
-- Tables
-- ----------------------------------------------------------
CREATE TABLE items (
  item_id SERIAL PRIMARY KEY,
  item_name VARCHAR(50) NOT NULL,
  price SMALLINT NOT NULL
);

CREATE TABLE customers (
  customer_id SERIAL PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL
);

-- ----------------------------------------------------------
-- Data
-- ----------------------------------------------------------
INSERT INTO items (item_name, price)
VALUES
  ('Small Desk', 100),
  ('Large desk', 300),
  ('Fan', 80);

INSERT INTO customers (first_name, last_name)
VALUES
  ('Greg', 'Jones'),
  ('Sandra', 'Jones'),
  ('Scott', 'Scott'),
  ('Trevor', 'Green'),
  ('Melanie', 'Johnson');

-- ----------------------------------------------------------
-- Queries
-- ----------------------------------------------------------

-- All the items
SELECT * FROM items;

-- All the items with a price above 80 (80 not included)
SELECT * FROM items WHERE price > 80;

-- All the items with a price below 300 (300 included)
SELECT * FROM items WHERE price <= 300;

-- All customers whose last name is 'Smith'
-- Outcome: an empty result (0 rows), there is no customer named Smith.
SELECT * FROM customers WHERE last_name = 'Smith';

-- All customers whose last name is 'Jones'
SELECT * FROM customers WHERE last_name = 'Jones';

-- All customers whose first name is not 'Scott'
SELECT * FROM customers WHERE first_name <> 'Scott';
