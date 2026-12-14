# Week 5 - Day 4 - Exercises XP (Express + Knex + PostgreSQL)

Both projects follow the structure `server/config`, `server/controllers`, `server/models`, `server/routes`.

## Setup (for each project)
1. Create the table with `schema.sql` (psql or pgAdmin).
2. Copy `env.example` to `.env` and fill in your PostgreSQL credentials.
3. `npm install`
4. Run: `node server.js` (blog-api, port 3000) or `node app.js` (book-api, port 5000).

| Exercise | Folder | Routes |
|---|---|---|
| 1. Blog API | `blog-api/` | `GET/POST /posts`, `GET/PUT/DELETE /posts/:id` |
| 2. Book API | `book-api/` | `GET/POST /api/books`, `GET /api/books/:bookId` |
