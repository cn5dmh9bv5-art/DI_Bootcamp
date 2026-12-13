-- ==========================================================
-- Week 4 - Day 4 - Exercises XP
-- ==========================================================


-- ----------------------------------------------------------
-- Exercise 1 : Items and customers (database "public")
-- ----------------------------------------------------------

-- All items, ordered by price (lowest to highest)
SELECT * FROM items
ORDER BY price ASC;

-- Items with a price above 80 (80 included), ordered by price (highest to lowest)
SELECT * FROM items
WHERE price >= 80
ORDER BY price DESC;

-- The first 3 customers in alphabetical order of the first name (A-Z),
-- without the primary key column
SELECT first_name, last_name FROM customers
ORDER BY first_name ASC
LIMIT 3;

-- All last names (no other columns), in reverse alphabetical order (Z-A)
SELECT last_name FROM customers
ORDER BY last_name DESC;


-- ----------------------------------------------------------
-- Exercise 2 : dvdrental database
-- ----------------------------------------------------------

-- All the columns from the customer table
SELECT * FROM customer;

-- Names with an alias "full_name"
SELECT first_name || ' ' || last_name AS full_name
FROM customer;

-- All the dates accounts were created, without duplicates
SELECT DISTINCT create_date
FROM customer;

-- All customer details, in descending order by first name
SELECT * FROM customer
ORDER BY first_name DESC;

-- Film ID, title, description, year of release and rental rate,
-- in ascending order of rental rate
SELECT film_id, title, description, release_year, rental_rate
FROM film
ORDER BY rental_rate ASC;

-- Address and phone number of all customers living in the Texas district
SELECT a.address, a.phone
FROM customer c
JOIN address a ON c.address_id = a.address_id
WHERE a.district = 'Texas';

-- All movie details where the movie id is 15 or 150
SELECT * FROM film
WHERE film_id IN (15, 150);

-- Check if my favorite movie exists
SELECT film_id, title, description, length, rental_rate
FROM film
WHERE title = 'Titanic Boondock';

-- All movies starting with the two first letters of my favorite movie
SELECT film_id, title, description, length, rental_rate
FROM film
WHERE title LIKE 'Ti%';

-- The 10 cheapest movies
SELECT film_id, title, rental_rate
FROM film
ORDER BY rental_rate ASC, film_id ASC
LIMIT 10;

-- The next 10 cheapest movies (Bonus: without LIMIT)
SELECT film_id, title, rental_rate
FROM film
ORDER BY rental_rate ASC, film_id ASC
OFFSET 10 ROWS
FETCH NEXT 10 ROWS ONLY;

-- Join customer and payment: first name, last name, amount and date
-- of every payment, ordered by customer id
SELECT c.customer_id, c.first_name, c.last_name, p.amount, p.payment_date
FROM customer c
JOIN payment p ON c.customer_id = p.customer_id
ORDER BY c.customer_id;

-- All the movies which are not in inventory
SELECT f.film_id, f.title
FROM film f
LEFT JOIN inventory i ON f.film_id = i.film_id
WHERE i.inventory_id IS NULL;

-- Which city is in which country
SELECT ci.city, co.country
FROM city ci
JOIN country co ON ci.country_id = co.country_id
ORDER BY co.country, ci.city;

-- Bonus: customer id, names, amount and date of payment,
-- ordered by the id of the staff member who sold the dvd
SELECT p.staff_id, c.customer_id, c.first_name, c.last_name, p.amount, p.payment_date
FROM customer c
JOIN payment p ON c.customer_id = p.customer_id
ORDER BY p.staff_id, c.customer_id;
