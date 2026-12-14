// Exercise 5: use lodash and the custom math module
const _ = require("lodash");
const { add, multiply } = require("./math.js");

const numbers = [4, 8, 15, 16, 23, 42];

console.log(`add(10, 5) = ${add(10, 5)}`);                  // 15
console.log(`multiply(6, 7) = ${multiply(6, 7)}`);          // 42
console.log(`lodash _.sum(numbers) = ${_.sum(numbers)}`);   // 108
console.log(`lodash _.max(numbers) = ${_.max(numbers)}`);   // 42
console.log(`lodash _.mean(numbers) = ${_.mean(numbers)}`); // 18

// Combine both: multiply the sum by 2
console.log(`multiply(_.sum(numbers), 2) = ${multiply(_.sum(numbers), 2)}`); // 216
