"use strict";
// ==========================================================
// Week 3 - Day 5 - Exercises XP (TypeScript)
// ==========================================================
// ----------------------------------------------------------
// Exercise 1: Hello, World! Program
// ----------------------------------------------------------
const message = "Hello, World!";
console.log(message);
// ----------------------------------------------------------
// Exercise 2: Type Annotations
// ----------------------------------------------------------
const age = 25;
const userName = "Alon";
console.log(age, userName);
// ----------------------------------------------------------
// Exercise 3: Union Types
// ----------------------------------------------------------
let id;
id = 101;
console.log(id);
id = "A-101";
console.log(id);
// ----------------------------------------------------------
// Exercise 4: Control Flow with if...else
// ----------------------------------------------------------
function checkNumber(value) {
    if (value > 0) {
        return "positive";
    }
    else if (value < 0) {
        return "negative";
    }
    else {
        return "zero";
    }
}
console.log(checkNumber(10)); // positive
console.log(checkNumber(-3)); // negative
console.log(checkNumber(0)); // zero
// ----------------------------------------------------------
// Exercise 5: Tuple Types
// ----------------------------------------------------------
function getDetails(name, age) {
    return [name, age, `Hello, ${name}! You are ${age} years old.`];
}
const details = getDetails("Alice", 25);
console.log(details); // ['Alice', 25, 'Hello, Alice! You are 25 years old.']
function createPerson(name, age) {
    return { name, age };
}
const person = createPerson("Bob", 30);
console.log(person); // { name: 'Bob', age: 30 }
// ----------------------------------------------------------
// Exercise 7: Type Assertions
// ----------------------------------------------------------
// Runs in the browser (see index.html, which has <input id="username">).
if (typeof document !== "undefined") {
    const element = document.getElementById("username");
    const input = element;
    input.value = "Typed with a type assertion";
    console.log(input.value);
}
// ----------------------------------------------------------
// Exercise 8: switch Statement with Complex Conditions
// ----------------------------------------------------------
function getAction(role) {
    switch (role) {
        case "admin":
            return "Manage users and settings";
        case "editor":
            return "Edit content";
        case "viewer":
            return "View content";
        case "guest":
            return "Limited access";
        default:
            return "Invalid role";
    }
}
console.log(getAction("admin")); // Manage users and settings
console.log(getAction("editor")); // Edit content
console.log(getAction("viewer")); // View content
console.log(getAction("guest")); // Limited access
console.log(getAction("unknown")); // Invalid role
function greet(name = "there") {
    return `Hello, ${name}!`;
}
console.log(greet()); // Hello, there!
console.log(greet("Alice")); // Hello, Alice!
