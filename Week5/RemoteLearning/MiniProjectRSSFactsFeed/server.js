// ==========================================================
// Mini-Project - RSS Facts Feed - EJS
// ==========================================================
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const Parser = require("rss-parser");

const RSS_URL = process.env.RSS_URL || "https://thefactfile.org/feed/";
const PORT = process.env.PORT || 3000;

const app = express();
const parser = new Parser();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// The EJS files are in the public directory (partials and pages)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "public"));

// ---------- Helpers ----------

// Get all the posts from the RSS feed
async function getPosts() {
  const feed = await parser.parseURL(RSS_URL);
  return feed.items.map((item) => ({
    title: item.title,
    link: item.link,
    pubDate: item.pubDate,
    creator: item.creator || item["dc:creator"] || "Unknown",
    categories: item.categories || [],
    content: item.contentSnippet || item.content || "",
  }));
}

// All the unique categories, sorted (for the select options)
function getCategories(posts) {
  return [...new Set(posts.flatMap((post) => post.categories))].sort();
}

// ---------- Routes ----------

// GET / - all the facts
app.get("/", async (req, res) => {
  try {
    const posts = await getPosts();
    res.render("pages/index", { posts, error: null });
  } catch (error) {
    console.error(error.message);
    res.status(502).render("pages/index", { posts: [], error: "Could not load the RSS feed." });
  }
});

// GET /search - search page, no posts at first
app.get("/search", async (req, res) => {
  try {
    const posts = await getPosts();
    res.render("pages/search", { posts: [], categories: getCategories(posts), message: null, error: null });
  } catch (error) {
    res.status(502).render("pages/search", { posts: [], categories: [], message: null, error: "Could not load the RSS feed." });
  }
});

// POST /search/title - posts whose title contains the text entered
app.post("/search/title", async (req, res) => {
  try {
    const title = (req.body.title || "").trim().toLowerCase();
    const posts = await getPosts();
    const results = title ? posts.filter((post) => post.title.toLowerCase().includes(title)) : [];
    res.render("pages/search", {
      posts: results,
      categories: getCategories(posts),
      message: `${results.length} post(s) found for the title "${req.body.title || ""}"`,
      error: null,
    });
  } catch (error) {
    res.status(502).render("pages/search", { posts: [], categories: [], message: null, error: "Could not load the RSS feed." });
  }
});

// POST /search/category - posts of the chosen category
app.post("/search/category", async (req, res) => {
  try {
    const category = req.body.category || "";
    const posts = await getPosts();
    const results = posts.filter((post) => post.categories.includes(category));
    res.render("pages/search", {
      posts: results,
      categories: getCategories(posts),
      message: `${results.length} post(s) found in the category "${category}"`,
      error: null,
    });
  } catch (error) {
    res.status(502).render("pages/search", { posts: [], categories: [], message: null, error: "Could not load the RSS feed." });
  }
});

app.listen(PORT, () => {
  console.log(`RSS Facts Feed is running on http://localhost:${PORT}`);
});

// Test of rss-parser from the documentation (console output)
if (process.env.RSS_DEMO === "1") {
  (async () => {
    const feed = await parser.parseURL(RSS_URL);
    console.log(feed.title);
    feed.items.forEach((item) => {
      console.log(item.title + ":" + item.link);
    });
  })();
}
