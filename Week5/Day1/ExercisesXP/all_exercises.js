// ==========================================================
// Week 5 - Day 1 - Exercises XP (Node.js modules & fs)
// Single-file version of all the exercises.
// The multi-file versions (one folder per exercise) are in this same
// directory: ex1/, ex2/, ex3/, todoApp/, math-app/, npm-beginner/, file-explorer/
// Run: npm install lodash chalk@4 && node all_exercises.js
// ==========================================================
const fs = require("fs");
const path = require("path");


// ----------------------------------------------------------
// Exercise 1: Multiple Exports and Import using CommonJS syntax
// products.js -> module.exports = products;
// shop.js     -> const products = require("./products.js");
// ----------------------------------------------------------
const products = [
  { name: "Laptop", price: 1200, category: "Electronics" },
  { name: "Headphones", price: 150, category: "Electronics" },
  { name: "Coffee Mug", price: 12, category: "Kitchen" },
  { name: "Notebook", price: 5, category: "Stationery" },
];

function findProduct(productName) {
  const product = products.find(
    (item) => item.name.toLowerCase() === productName.toLowerCase()
  );
  if (product) {
    console.log(`${product.name} - $${product.price} - Category: ${product.category}`);
  } else {
    console.log(`Product "${productName}" not found.`);
  }
  return product;
}

console.log("--- Exercise 1 ---");
findProduct("Laptop");
findProduct("coffee mug");
findProduct("Phone");


// ----------------------------------------------------------
// Exercise 2: Advanced Module Usage using ES6 module syntax
// data.js -> export default persons;
// app.js  -> import persons from "./data.js";
// ----------------------------------------------------------
const persons = [
  { name: "Alice", age: 28, location: "Paris" },
  { name: "Bob", age: 35, location: "London" },
  { name: "Charlie", age: 22, location: "Tel Aviv" },
  { name: "Diana", age: 41, location: "New York" },
];

function printAverageAge(people) {
  const totalAge = people.reduce((sum, person) => sum + person.age, 0);
  const average = totalAge / people.length;
  console.log(`The average age is ${average.toFixed(2)}`);
  return average;
}

console.log("--- Exercise 2 ---");
printAverageAge(persons); // 31.50


// ----------------------------------------------------------
// Exercise 3: File Management using CommonJS syntax
// fileManager.js -> module.exports = { readFile, writeFile };
// ----------------------------------------------------------
const fileManager = {
  readFile(filePath) {
    return fs.readFileSync(filePath, "utf8");
  },
  writeFile(filePath, content) {
    fs.writeFileSync(filePath, content, "utf8");
  },
};

console.log("--- Exercise 3 ---");
const helloPath = path.join(__dirname, "Hello World.txt");
const byePath = path.join(__dirname, "Bye World.txt");
fileManager.writeFile(helloPath, "Hello World !! ");
fileManager.writeFile(byePath, "Bye World !! ");
console.log(`Content of "Hello World.txt": ${fileManager.readFile(helloPath)}`);
fileManager.writeFile(byePath, "Writing to the file");
console.log(`New content of "Bye World.txt": ${fileManager.readFile(byePath)}`);


// ----------------------------------------------------------
// Exercise 4: Todo List using ES6 module syntax
// todo.js -> export class TodoList { ... }
// app.js  -> import { TodoList } from "./todo.js";
// ----------------------------------------------------------
class TodoList {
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

console.log("--- Exercise 4 ---");
const myTodos = new TodoList();
myTodos.addTask("Learn Node.js modules");
myTodos.addTask("Build a REST API");
myTodos.addTask("Push to GitHub");
myTodos.completeTask(1);
myTodos.completeTask(3);
myTodos.listTasks();


// ----------------------------------------------------------
// Exercise 5: Creating and Using a Custom Module (math-app + lodash)
// math.js -> module.exports = { add, multiply };
// ----------------------------------------------------------
const _ = require("lodash");
const math = {
  add: (a, b) => a + b,
  multiply: (a, b) => a * b,
};

console.log("--- Exercise 5 ---");
const numbers = [4, 8, 15, 16, 23, 42];
console.log(`add(10, 5) = ${math.add(10, 5)}`);
console.log(`multiply(6, 7) = ${math.multiply(6, 7)}`);
console.log(`lodash _.sum(numbers) = ${_.sum(numbers)}`);
console.log(`lodash _.max(numbers) = ${_.max(numbers)}`);
console.log(`lodash _.mean(numbers) = ${_.mean(numbers)}`);
console.log(`multiply(_.sum(numbers), 2) = ${math.multiply(_.sum(numbers), 2)}`);


// ----------------------------------------------------------
// Exercise 6: Simple NPM Package Usage (chalk v4 supports require)
// ----------------------------------------------------------
const chalk = require("chalk");

console.log("--- Exercise 6 ---");
console.log(chalk.blue("Hello from Node.js!"));
console.log(chalk.green.bold("Success: chalk is installed and working."));
console.log(chalk.bgYellow.black(" Warning: this is a highlighted message "));
console.log(chalk.magenta("Mix ") + chalk.cyan("multiple ") + chalk.yellow("colors!"));


// ----------------------------------------------------------
// Exercise 7: Reading and Copying Files
// copy-file.js     -> copy source.txt to destination.txt
// read-directory.js -> list the files of a directory
// ----------------------------------------------------------
console.log("--- Exercise 7 ---");
const sourcePath = path.join(__dirname, "source.txt");
const destinationPath = path.join(__dirname, "destination.txt");
fs.writeFileSync(sourcePath, "This is the content of the source file.\n", "utf8");

const sourceContent = fs.readFileSync(sourcePath, "utf8");
fs.writeFileSync(destinationPath, sourceContent, "utf8");
console.log("source.txt has been copied to destination.txt");

const files = fs.readdirSync(__dirname);
console.log(`Files in ${__dirname}:`);
files.forEach((file) => console.log(`- ${file}`));
