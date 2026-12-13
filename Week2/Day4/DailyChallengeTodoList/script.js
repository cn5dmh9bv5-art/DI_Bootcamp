// ==========================================================
// Week 2 - Day 4 - Daily Challenge: Todo list
// ==========================================================
// Bonus I and Bonus II are included:
// - tasks is an array of task objects { task_id, text, done }
// - doneTask() crosses out a task in red
// - deleteTask() removes a task from the array and the DOM

const tasks = [];
let nextTaskId = 0;

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const listTasks = document.querySelector(".listTasks");

function addTask(event) {
  event.preventDefault();

  const text = input.value.trim();
  // Check that the input is not empty
  if (text === "") {
    return;
  }

  // Add the task to the array
  const task = { task_id: nextTaskId, text: text, done: false };
  tasks.push(task);
  nextTaskId++;

  // Add the task to the DOM
  const taskDiv = document.createElement("div");
  taskDiv.classList.add("task");
  taskDiv.setAttribute("data-task-id", task.task_id);

  // "X" button (Font Awesome icon)
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.classList.add("delete-button");
  deleteButton.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  deleteButton.addEventListener("click", deleteTask);

  // Checkbox with the task as label
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = `task-${task.task_id}`;
  checkbox.addEventListener("change", doneTask);

  const label = document.createElement("label");
  label.htmlFor = checkbox.id;
  label.textContent = task.text;

  taskDiv.appendChild(deleteButton);
  taskDiv.appendChild(checkbox);
  taskDiv.appendChild(label);
  listTasks.appendChild(taskDiv);

  input.value = "";
}

// Bonus I: mark a task as done
function doneTask(event) {
  const taskDiv = event.target.closest(".task");
  const taskId = Number(taskDiv.getAttribute("data-task-id"));
  const task = tasks.find((t) => t.task_id === taskId);

  task.done = event.target.checked;
  taskDiv.classList.toggle("done", task.done);
}

// Bonus II: delete a task
function deleteTask(event) {
  const taskDiv = event.target.closest(".task");
  const taskId = Number(taskDiv.getAttribute("data-task-id"));
  const index = tasks.findIndex((t) => t.task_id === taskId);

  if (index !== -1) {
    tasks.splice(index, 1);
  }
  taskDiv.remove();
}

form.addEventListener("submit", addTask);
