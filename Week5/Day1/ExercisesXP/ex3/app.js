// Exercise 3: use the fileManager module
const path = require("path");
const { readFile, writeFile } = require("./fileManager.js");

const helloPath = path.join(__dirname, "Hello World.txt");
const byePath = path.join(__dirname, "Bye World.txt");

const helloContent = readFile(helloPath);
console.log(`Content of "Hello World.txt": ${helloContent}`);

writeFile(byePath, "Writing to the file");
console.log(`New content of "Bye World.txt": ${readFile(byePath)}`);
