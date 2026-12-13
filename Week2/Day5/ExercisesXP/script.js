// ==========================================================
// Week 2 - Day 5 - Exercises XP
// ==========================================================


// ----------------------------------------------------------
// Exercise 1 : Scope
// Predictions (each block is analysed on its own).
// ----------------------------------------------------------

// #1
// function funcOne() {
//   let a = 5;
//   if (a > 1) {
//     a = 3;
//   }
//   alert(`inside the funcOne function ${a}`);
// }
// #1.1 funcOne() -> alerts "inside the funcOne function 3"
//      a is 5, then 5 > 1 so a is reassigned to 3.
// #1.2 With const: TypeError "Assignment to constant variable"
//      because a const can't be reassigned (a = 3 fails).

// #2
// let a = 0;
// function funcTwo() { a = 5; }
// function funcThree() { alert(`inside the funcThree function ${a}`); }
// #2.1 funcThree() -> "inside the funcThree function 0"
//      funcTwo()   -> changes the global a to 5
//      funcThree() -> "inside the funcThree function 5"
// #2.2 With const: funcThree() shows 0, then funcTwo() throws
//      TypeError (can't reassign a const), so a stays 0.

// #3
// function funcFour() { window.a = "hello"; }
// function funcFive() { alert(`inside the funcFive function ${a}`); }
// #3.1 funcFour() creates a global property a = "hello" on window,
//      funcFive() -> "inside the funcFive function hello"

// #4
// let a = 1;
// function funcSix() {
//   let a = "test";
//   alert(`inside the funcSix function ${a}`);
// }
// #4.1 funcSix() -> "inside the funcSix function test"
//      The a inside the function is a new local variable that
//      shadows the global a (which stays 1).
// #4.2 With const: same result "test", because the local const a
//      is a different variable and is never reassigned.

// #5
// let a = 2;
// if (true) {
//   let a = 5;
//   alert(`in the if block ${a}`);
// }
// alert(`outside of the if block ${a}`);
// #5.1 -> "in the if block 5" then "outside of the if block 2"
//      let is block scoped: the a inside the if block only exists there.
// #5.2 With const: exactly the same result, const is also block scoped
//      and no variable is reassigned.


// ----------------------------------------------------------
// Exercise 2 : Ternary operator
// ----------------------------------------------------------
const winBattle = () => true;

const experiencePoints = winBattle() ? 10 : 1;
console.log(experiencePoints); // 10


// ----------------------------------------------------------
// Exercise 3 : Is it a string ?
// ----------------------------------------------------------
const isString = (value) => typeof value === "string";

console.log(isString("hello"));      // true
console.log(isString([1, 2, 4, 0])); // false


// ----------------------------------------------------------
// Exercise 4 : Find the sum
// ----------------------------------------------------------
const sum = (a, b) => a + b;

console.log(sum(3, 4)); // 7


// ----------------------------------------------------------
// Exercise 5 : Kg and grams
// ----------------------------------------------------------
// Function declaration
function kgToGrams(kg) {
  return kg * 1000;
}
console.log(kgToGrams(2)); // 2000

// Function expression
const kgToGramsExpression = function (kg) {
  return kg * 1000;
};
console.log(kgToGramsExpression(3)); // 3000

// Difference: a function declaration is hoisted (usable before its line), a function expression is not.

// One line arrow function
const kgToGramsArrow = (kg) => kg * 1000;
console.log(kgToGramsArrow(4)); // 4000


// ----------------------------------------------------------
// Exercise 6 : Fortune teller
// Self invoking function (IIFE) with 4 arguments
// ----------------------------------------------------------
(function (numberOfChildren, partnerName, location, jobTitle) {
  const fortune = document.getElementById("fortune");
  fortune.textContent = `You will be a ${jobTitle} in ${location}, and married to ${partnerName} with ${numberOfChildren} kids.`;
})(3, "Maya", "Tel Aviv", "Full-Stack Developer");


// ----------------------------------------------------------
// Exercise 7 : Welcome
// Self invoking function that adds the user to the navbar
// ----------------------------------------------------------
(function (userName) {
  const navbar = document.getElementById("navbar");

  const userDiv = document.createElement("div");
  userDiv.classList.add("user");

  const profilePicture = document.createElement("img");
  profilePicture.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}`;
  profilePicture.alt = `${userName}'s profile picture`;
  profilePicture.width = 40;

  const nameSpan = document.createElement("span");
  nameSpan.textContent = `Welcome, ${userName}`;

  userDiv.appendChild(profilePicture);
  userDiv.appendChild(nameSpan);
  navbar.appendChild(userDiv);
})("John");


// ----------------------------------------------------------
// Exercise 8 : Juice Bar
// ----------------------------------------------------------
const juiceBar = document.getElementById("juiceBar");

// Part I
function makeJuiceOne(size) {
  function addIngredients(first, second, third) {
    const sentence = document.createElement("p");
    sentence.textContent = `The client wants a ${size} juice, containing ${first}, ${second}, ${third}.`;
    juiceBar.appendChild(sentence);
  }

  addIngredients("apple", "banana", "mango");
}

makeJuiceOne("medium");

// Part II
function makeJuice(size) {
  const ingredients = [];

  function addIngredients(first, second, third) {
    ingredients.push(first, second, third);
  }

  function displayJuice() {
    const sentence = document.createElement("p");
    sentence.textContent = `The client wants a ${size} juice, containing ${ingredients.join(", ")}.`;
    juiceBar.appendChild(sentence);
  }

  addIngredients("apple", "banana", "mango");
  addIngredients("orange", "strawberry", "kiwi");
  displayJuice();
}

makeJuice("large");
