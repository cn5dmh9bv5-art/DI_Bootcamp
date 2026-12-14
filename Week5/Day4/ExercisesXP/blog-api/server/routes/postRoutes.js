// Post routes
const express = require("express");
const controller = require("../controllers/postController.js");

const router = express.Router();

router.get("/", controller.getAllPosts);
router.get("/:id", controller.getPostById);
router.post("/", controller.createPost);
router.put("/:id", controller.updatePost);
router.delete("/:id", controller.deletePost);

module.exports = router;
