// Exercise 4: use the TodoList class
import { TodoList } from "./todo.js";

const myTodos = new TodoList();
myTodos.addTask("Learn Node.js modules");
myTodos.addTask("Build a REST API");
myTodos.addTask("Push to GitHub");

myTodos.completeTask(1);
myTodos.completeTask(3);

myTodos.listTasks();
