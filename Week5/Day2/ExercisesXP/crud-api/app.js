// Exercise 3 - Parts 1 and 3: Express server using the data module
const express = require("express");
const { fetchPosts } = require("./data/dataService.js");

const app = express();
const PORT = 5000;

app.get("/api/posts", async (req, res) => {
  try {
    const posts = await fetchPosts();
    console.log(`Data successfully retrieved: ${posts.length} posts sent as response.`);
    res.json(posts);
  } catch (error) {
    console.error("Error while fetching posts:", error.message);
    res.status(500).json({ message: "Could not fetch posts" });
  }
});

app.listen(PORT, () => {
  console.log(`CRUD API is running on http://localhost:${PORT}`);
});
