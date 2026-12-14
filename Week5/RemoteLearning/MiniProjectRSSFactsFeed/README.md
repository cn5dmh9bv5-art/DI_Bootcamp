# Mini-Project - RSS Facts Feed - EJS

RSS reader about facts, built with Node.js, Express, EJS and rss-parser.
Feed: https://thefactfile.org/feed/

## Run
```bash
npm install
node server.js   # http://localhost:3000
```

## Routes
| Method | Route | Description |
|---|---|---|
| GET | `/` | All the facts from the RSS feed (`pages/index.ejs`) |
| GET | `/search` | Search page, no posts displayed at first (`pages/search.ejs`) |
| POST | `/search/title` | Posts whose title contains the text entered |
| POST | `/search/category` | Posts of the chosen category |

## Structure
```
public/
  partials/  head.ejs, header.ejs, posts.ejs, footer.ejs
  pages/     index.ejs, search.ejs
server.js
```
