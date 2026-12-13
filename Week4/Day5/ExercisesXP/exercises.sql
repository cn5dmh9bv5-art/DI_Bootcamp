-- ==========================================================
-- Week 4 - Day 5 - Exercises XP (dvdrental database)
-- ==========================================================


-- ----------------------------------------------------------
-- Exercise 1 : DVD Rental
-- ----------------------------------------------------------

-- All the languages
SELECT * FROM language;

-- All films joined with their languages
SELECT f.title, f.description, l.name AS language_name
FROM film f
JOIN language l ON f.language_id = l.language_id;

-- All languages, even if there are no films in those languages
SELECT f.title, f.description, l.name AS language_name
FROM language l
LEFT JOIN film f ON f.language_id = l.language_id;

-- New table new_film
CREATE TABLE new_film (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);

INSERT INTO new_film (name)
VALUES
  ('Inception'),
  ('Interstellar'),
  ('The Matrix');

-- New table customer_review
-- ON DELETE CASCADE: if a film is deleted, its reviews are deleted too.
CREATE TABLE customer_review (
  review_id SERIAL PRIMARY KEY NOT NULL,
  film_id INTEGER NOT NULL REFERENCES new_film (id) ON DELETE CASCADE,
  language_id SMALLINT NOT NULL REFERENCES language (language_id),
  title VARCHAR(255) NOT NULL,
  score SMALLINT NOT NULL CHECK (score BETWEEN 1 AND 10),
  review_text TEXT,
  last_update TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 2 movie reviews linked to valid films and languages
INSERT INTO customer_review (film_id, language_id, title, score, review_text)
VALUES
  ((SELECT id FROM new_film WHERE name = 'Inception'),
   (SELECT language_id FROM language WHERE name = 'English'),
   'A mind-bending masterpiece', 9,
   'Great story, amazing visuals and a soundtrack that stays with you.'),
  ((SELECT id FROM new_film WHERE name = 'The Matrix'),
   (SELECT language_id FROM language WHERE name = 'French'),
   'Un classique', 8,
   'Un film culte avec des scenes d''action inoubliables.');

-- Delete a film that has a review
DELETE FROM new_film WHERE name = 'Inception';
-- Result: thanks to ON DELETE CASCADE, the review of "Inception" is
-- automatically deleted from customer_review. Only the review of
-- "The Matrix" remains:
SELECT * FROM customer_review;


-- ----------------------------------------------------------
-- Exercise 2 : DVD Rental
-- ----------------------------------------------------------

-- Change the language of some films (with valid languages)
UPDATE film
SET language_id = (SELECT language_id FROM language WHERE name = 'French')
WHERE film_id IN (1, 2, 3);

UPDATE film
SET language_id = (SELECT language_id FROM language WHERE name = 'Italian')
WHERE film_id IN (4, 5);

-- Foreign keys of the customer table:
--   customer.address_id -> address.address_id
--   customer.store_id   -> store.store_id
-- So when we INSERT a customer, the address_id and the store_id must
-- already exist in the address and store tables, otherwise the INSERT fails.
SELECT conname, pg_get_constraintdef(oid)
FROM pg_constraint
WHERE conrelid = 'customer'::regclass AND contype = 'f';

-- Drop the customer_review table.
-- It is an easy step: no other table references customer_review,
-- so no extra checking is needed (no foreign key depends on it).
DROP TABLE customer_review;

-- How many rentals are still outstanding (not returned yet)
SELECT COUNT(*) AS outstanding_rentals
FROM rental
WHERE return_date IS NULL;

-- The 30 most expensive movies which are outstanding
SELECT f.film_id, f.title, f.replacement_cost
FROM rental r
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
WHERE r.return_date IS NULL
ORDER BY f.replacement_cost DESC
LIMIT 30;

-- 1st film: about a sumo wrestler, one of the actors is Penelope Monroe
SELECT f.film_id, f.title, f.description
FROM film f
JOIN film_actor fa ON f.film_id = fa.film_id
JOIN actor a ON fa.actor_id = a.actor_id
WHERE a.first_name = 'Penelope' AND a.last_name = 'Monroe'
  AND f.description ILIKE '%sumo%';

-- 2nd film: a short documentary (less than 1 hour long), rated "R"
SELECT f.film_id, f.title, f.length, f.rating
FROM film f
JOIN film_category fc ON f.film_id = fc.film_id
JOIN category c ON fc.category_id = c.category_id
WHERE c.name = 'Documentary'
  AND f.length < 60
  AND f.rating = 'R';

-- 3rd film: rented by Matthew Mahan, paid over $4.00,
-- returned between July 28th and August 1st, 2005
SELECT f.film_id, f.title, p.amount, r.return_date
FROM customer cu
JOIN rental r ON cu.customer_id = r.customer_id
JOIN payment p ON r.rental_id = p.rental_id
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
WHERE cu.first_name = 'Matthew' AND cu.last_name = 'Mahan'
  AND p.amount > 4.00
  AND r.return_date BETWEEN '2005-07-28' AND '2005-08-01';

-- 4th film: watched by Matthew Mahan, "boat" in the title or description,
-- very expensive to replace
SELECT f.film_id, f.title, f.description, f.replacement_cost
FROM customer cu
JOIN rental r ON cu.customer_id = r.customer_id
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
WHERE cu.first_name = 'Matthew' AND cu.last_name = 'Mahan'
  AND (f.title ILIKE '%boat%' OR f.description ILIKE '%boat%')
ORDER BY f.replacement_cost DESC
LIMIT 1;
