// ==========================================================
// Week 3 - Day 5 - Exercises XP (TypeScript)
// ==========================================================


// ----------------------------------------------------------
// Exercise 1: Hello, World! Program
// ----------------------------------------------------------
const message: string = "Hello, World!";
console.log(message);


// ----------------------------------------------------------
// Exercise 2: Type Annotations
// ----------------------------------------------------------
const age: number = 25;
const userName: string = "Alon";
console.log(age, userName);


// ----------------------------------------------------------
// Exercise 3: Union Types
// ----------------------------------------------------------
let id: string | number;
id = 101;
console.log(id);
id = "A-101";
console.log(id);


// ----------------------------------------------------------
// Exercise 4: Control Flow with if...else
// ----------------------------------------------------------
function checkNumber(value: number): string {
  if (value > 0) {
    return "positive";
  } else if (value < 0) {
    return "negative";
  } else {
    return "zero";
  }
}

console.log(checkNumber(10));  // positive
console.log(checkNumber(-3));  // negative
console.log(checkNumber(0));   // zero


// ----------------------------------------------------------
// Exercise 5: Tuple Types
// ----------------------------------------------------------
function getDetails(name: string, age: number): [string, number, string] {
  return [name, age, `Hello, ${name}! You are ${age} years old.`];
}

const details = getDetails("Alice", 25);
console.log(details); // ['Alice', 25, 'Hello, Alice! You are 25 years old.']


// ----------------------------------------------------------
// Exercise 6: Object Type Annotations
// ----------------------------------------------------------
type Person = {
  name: string;
  age: number;
};

function createPerson(name: string, age: number): Person {
  return { name, age };
}

const person: Person = createPerson("Bob", 30);
console.log(person); // { name: 'Bob', age: 30 }


// ----------------------------------------------------------
// Exercise 7: Type Assertions
// ----------------------------------------------------------
// Runs in the browser (see index.html, which has <input id="username">).
if (typeof document !== "undefined") {
  const element = document.getElementById("username");
  const input = element as HTMLInputElement;
  input.value = "Typed with a type assertion";
  console.log(input.value);
}


// ----------------------------------------------------------
// Exercise 8: switch Statement with Complex Conditions
// ----------------------------------------------------------
function getAction(role: string): string {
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

console.log(getAction("admin"));   // Manage users and settings
console.log(getAction("editor"));  // Edit content
console.log(getAction("viewer"));  // View content
console.log(getAction("guest"));   // Limited access
console.log(getAction("unknown")); // Invalid role


// ----------------------------------------------------------
// Exercise 9: Function Overloading with Default Parameters
// ----------------------------------------------------------
function greet(): string;
function greet(name: string): string;
function greet(name: string = "there"): string {
  return `Hello, ${name}!`;
}

console.log(greet());        // Hello, there!
console.log(greet("Alice")); // Hello, Alice!
