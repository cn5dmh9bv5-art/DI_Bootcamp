// Exercise 2: import the persons and print the average age
import persons from "./data.js";

function printAverageAge(people) {
  const totalAge = people.reduce((sum, person) => sum + person.age, 0);
  const average = totalAge / people.length;
  console.log(`The average age is ${average.toFixed(2)}`);
  return average;
}

printAverageAge(persons); // The average age is 31.50
