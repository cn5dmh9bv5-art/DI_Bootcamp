// Exercise 4: Todo List using ES6 module syntax
export class TodoList {
  constructor() {
    this.tasks = [];
  }

  addTask(title) {
    const task = { id: this.tasks.length + 1, title, completed: false };
    this.tasks.push(task);
    return task;
  }

  completeTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      console.log(`Task ${id} not found.`);
      return null;
    }
    task.completed = true;
    return task;
  }

  listTasks() {
    this.tasks.forEach((task) => {
      console.log(`${task.id}. [${task.completed ? "x" : " "}] ${task.title}`);
    });
    return this.tasks;
  }
}
