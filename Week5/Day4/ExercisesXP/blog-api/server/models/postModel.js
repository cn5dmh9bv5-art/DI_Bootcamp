// Post model: all the database queries for the posts table
const db = require("../config/db.js");

const getAllPosts = () => db("posts").select("id", "title", "content").orderBy("id");

const getPostById = (id) => db("posts").select("id", "title", "content").where({ id }).first();

const createPost = async ({ title, content }) => {
  const [post] = await db("posts").insert({ title, content }).returning(["id", "title", "content"]);
  return post;
};

const updatePost = async (id, fields) => {
  const [post] = await db("posts").where({ id }).update(fields).returning(["id", "title", "content"]);
  return post;
};

const deletePost = async (id) => {
  const [post] = await db("posts").where({ id }).del().returning(["id", "title", "content"]);
  return post;
};

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };
