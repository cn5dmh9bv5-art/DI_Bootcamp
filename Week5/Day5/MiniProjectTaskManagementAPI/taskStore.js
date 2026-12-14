// Read and write the tasks in the JSON file
const fs = require("fs/promises");
const path = require("path");

const TASKS_FILE = path.join(__dirname, "data", "tasks.json");

async function readTasks() {
  try {
    const content = await fs.readFile(TASKS_FILE, "utf8");
    const tasks = JSON.parse(content || "[]");
    if (!Array.isArray(tasks)) {
      throw new Error("tasks.json must contain an array");
    }
    return tasks;
  } catch (error) {
    // If the file doesn't exist yet, start with an empty list
    if (error.code === "ENOENT") {
      await writeTasks([]);
      return [];
    }
    throw new Error(`Could not read tasks file: ${error.message}`);
  }
}

async function writeTasks(tasks) {
  try {
    await fs.mkdir(path.dirname(TASKS_FILE), { recursive: true });
    await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2), "utf8");
  } catch (error) {
    throw new Error(`Could not write tasks file: ${error.message}`);
  }
}

module.exports = { readTasks, writeTasks };
