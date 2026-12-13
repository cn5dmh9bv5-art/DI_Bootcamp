// ==========================================================
// Week 3 - Day 1 - Exercises XP
// ==========================================================


// ----------------------------------------------------------
// Exercise 1 : Colors
// ----------------------------------------------------------
const colors = ["Blue", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow"];

colors.forEach((color, index) => {
  console.log(`${index + 1}# choice is ${color}.`);
});

console.log(colors.some((color) => color === "Violet") ? "Yeah" : "No...");


// ----------------------------------------------------------
// Exercise 2 : Colors #2
// ----------------------------------------------------------
const ordinal = ["th", "st", "nd", "rd"];

colors.forEach((color, index) => {
  const position = index + 1;
  // 1 -> st, 2 -> nd, 3 -> rd, everything else -> th
  const suffix = position <= 3 ? ordinal[position] : ordinal[0];
  console.log(`${position}${suffix} choice is ${color}.`);
});


// ----------------------------------------------------------
// Exercise 3 : Analyzing
// ----------------------------------------------------------
// ------1------
const fruits = ["apple", "orange"];
const vegetables = ["carrot", "potato"];
const result = ["bread", ...vegetables, "chicken", ...fruits];
console.log(result);
// Output: ['bread', 'carrot', 'potato', 'chicken', 'apple', 'orange']
// The spread operator copies the elements of each array into the new array.

// ------2------
const country = "USA";
console.log([...country]);
// Output: ['U', 'S', 'A']
// A string is iterable, so spreading it gives an array of its characters.

// ------Bonus------
const newArray = [...[, ,]];
console.log(newArray);
// Output: [undefined, undefined]
// [,,] is an array with 2 empty slots; spreading it turns them into undefined.


// ----------------------------------------------------------
// Exercise 4 : Employees
// ----------------------------------------------------------
const users = [
  { firstName: "Bradley", lastName: "Bouley", role: "Full Stack Resident" },
  { firstName: "Chloe", lastName: "Alnaji", role: "Full Stack Resident" },
  { firstName: "Jonathan", lastName: "Baughn", role: "Enterprise Instructor" },
  { firstName: "Michael", lastName: "Herman", role: "Lead Instructor" },
  { firstName: "Robert", lastName: "Hajek", role: "Full Stack Resident" },
  { firstName: "Wes", lastName: "Reid", role: "Instructor" },
  { firstName: "Zach", lastName: "Klabunde", role: "Instructor" },
];

// 1. map(): welcome message with the first name
const welcomeStudents = users.map((user) => `Hello ${user.firstName}`);
console.log(welcomeStudents);

// 2. filter(): only the Full Stack Residents
const fullStackResidents = users.filter((user) => user.role === "Full Stack Resident");
console.log(fullStackResidents);

// 3. Bonus: filter() + map(): last names of the Full Stack Residents
const residentsLastNames = users
  .filter((user) => user.role === "Full Stack Resident")
  .map((user) => user.lastName);
console.log(residentsLastNames); // ['Bouley', 'Alnaji', 'Hajek']


// ----------------------------------------------------------
// Exercise 5 : Star Wars
// ----------------------------------------------------------
const epic = ["a", "long", "time", "ago", "in a", "galaxy", "far far", "away"];

const epicSentence = epic.reduce((sentence, word) => `${sentence} ${word}`);
console.log(epicSentence); // a long time ago in a galaxy far far away


// ----------------------------------------------------------
// Exercise 6 : Employees #2
// ----------------------------------------------------------
const students = [
  { name: "Ray", course: "Computer Science", isPassed: true },
  { name: "Liam", course: "Computer Science", isPassed: false },
  { name: "Jenner", course: "Information Technology", isPassed: true },
  { name: "Marco", course: "Robotics", isPassed: true },
  { name: "Kimberly", course: "Artificial Intelligence", isPassed: false },
  { name: "Jamie", course: "Big Data", isPassed: false },
];

// filter(): students that passed the course
const passedStudents = students.filter((student) => student.isPassed);
console.log(passedStudents);

// Bonus: filter() + forEach() to congratulate them
students
  .filter((student) => student.isPassed)
  .forEach((student) => {
    console.log(`Good job ${student.name}, you passed the course in ${student.course}`);
  });
