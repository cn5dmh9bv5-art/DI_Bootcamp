// Task routes (express.Router)
const express = require("express");
const { readTasks, writeTasks } = require("../taskStore.js");

const router = express.Router();

// ---------- Validation helpers ----------
function validateTask(body, isUpdate) {
  const errors = [];
  const { title, description, completed } = body || {};

  if (!isUpdate && (title === undefined || title === null)) {
    errors.push("title is required");
  }
  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    errors.push("title must be a non-empty string");
  }
  if (description !== undefined && typeof description !== "string") {
    errors.push("description must be a string");
  }
  if (completed !== undefined && typeof completed !== "boolean") {
    errors.push("completed must be a boolean");
  }
  if (isUpdate && title === undefined && description === undefined && completed === undefined) {
    errors.push("provide at least one field to update: title, description or completed");
  }
  return errors;
}

function parseId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ message: "id must be a positive integer" });
    return null;
  }
  return id;
}

// ---------- Routes ----------

// GET /tasks - all the tasks
router.get("/", async (req, res, next) => {
  try {
    res.json(await readTasks());
  } catch (error) {
    next(error);
  }
});

// GET /tasks/:id - one task
router.get("/:id", async (req, res, next) => {
  try {
    const id = parseId(req, res);
    if (id === null) return;
    const task = (await readTasks()).find((t) => t.id === id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
  } catch (error) {
    next(error);
  }
});

// POST /tasks - create a task
router.post("/", async (req, res, next) => {
  try {
    const errors = validateTask(req.body, false);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }
    const tasks = await readTasks();
    const newTask = {
      id: tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
      title: req.body.title.trim(),
      description: req.body.description || "",
      completed: req.body.completed ?? false,
      createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    await writeTasks(tasks);
    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
});

// PUT /tasks/:id - update a task
router.put("/:id", async (req, res, next) => {
  try {
    const id = parseId(req, res);
    if (id === null) return;
    const errors = validateTask(req.body, true);
    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }
    const tasks = await readTasks();
    const task = tasks.find((t) => t.id === id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    const { title, description, completed } = req.body;
    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description;
    if (completed !== undefined) task.completed = completed;
    task.updatedAt = new Date().toISOString();
    await writeTasks(tasks);
    res.json(task);
  } catch (error) {
    next(error);
  }
});

// DELETE /tasks/:id - delete a task
router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseId(req, res);
    if (id === null) return;
    const tasks = await readTasks();
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      return res.status(404).json({ message: "Task not found" });
    }
    const [deletedTask] = tasks.splice(index, 1);
    await writeTasks(tasks);
    res.json({ message: "Task deleted", task: deletedTask });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
