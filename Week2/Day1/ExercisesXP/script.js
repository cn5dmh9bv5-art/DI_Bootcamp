// ==========================================================
// Week 2 - Day 1 - Exercises XP
// ==========================================================


// ----------------------------------------------------------
// Exercise 1 : List of people
// ----------------------------------------------------------
const people = ["Greg", "Mary", "Devon", "James"];

// Part I - Review about arrays
// Remove "Greg" from the people array
people.shift();

// Replace "James" with "Jason"
people[people.indexOf("James")] = "Jason";

// Add your name to the end of the people array
people.push("Alon");

// Console.log Mary's index
console.log(people.indexOf("Mary")); // 0

// Copy of the people array using slice, without "Mary" and without my name
const peopleCopy = people.slice(1, people.length - 1);
console.log(peopleCopy); // ["Devon", "Jason"]

// Index of "Foo"
console.log(people.indexOf("Foo")); // -1
// It returns -1 because "Foo" is not in the array: indexOf returns -1
// when the element can't be found.

// Variable "last" = last element of the array
// The index of the last element is always length - 1
const last = people[people.length - 1];
console.log(last); // "Alon"

// Part II - Loops
// Iterate through the people array and console.log each person
for (const person of people) {
  console.log(person);
}

// Iterate and exit the loop after console.log "Devon"
for (const person of people) {
  console.log(person);
  if (person === "Devon") {
    break;
  }
}


// ----------------------------------------------------------
// Exercise 2 : Your favorite colors
// ----------------------------------------------------------
const colors = ["blue", "red", "green", "black", "purple"];

for (let i = 0; i < colors.length; i++) {
  console.log(`My #${i + 1} choice is ${colors[i]}`);
}

// Bonus: correct suffix for each number
const suffixes = ["st", "nd", "rd", "th", "th"];
for (let i = 0; i < colors.length; i++) {
  console.log(`My ${i + 1}${suffixes[i]} choice is ${colors[i]}`);
}


// ----------------------------------------------------------
// Exercise 3 : Repeat the question
// Prompt the user for a number. The prompt returns a string,
// so we convert it with Number().
// While the number is smaller than 10, keep asking.
// A do...while loop is the most relevant: we ask at least once.
// ----------------------------------------------------------
let userNumber;
do {
  const answer = prompt("Enter a number:");
  console.log(typeof answer); // "string"
  userNumber = Number(answer);
} while (isNaN(userNumber) || userNumber < 10); // also ask again if it's not a number
console.log(`Your number is ${userNumber}`);


// ----------------------------------------------------------
// Exercise 4 : Building Management
// ----------------------------------------------------------
const building = {
  numberOfFloors: 4,
  numberOfAptByFloor: {
    firstFloor: 3,
    secondFloor: 4,
    thirdFloor: 9,
    fourthFloor: 2,
  },
  nameOfTenants: ["Sarah", "Dan", "David"],
  numberOfRoomsAndRent: {
    sarah: [3, 990],
    dan: [4, 1000],
    david: [1, 500],
  },
};

// Number of floors
console.log(building.numberOfFloors);

// Apartments on floors 1 and 3
console.log(building.numberOfAptByFloor.firstFloor);
console.log(building.numberOfAptByFloor.thirdFloor);

// Name of the second tenant and the number of rooms he has
const secondTenant = building.nameOfTenants[1];
const secondTenantRooms = building.numberOfRoomsAndRent[secondTenant.toLowerCase()][0];
console.log(`${secondTenant} has ${secondTenantRooms} rooms`);

// If Sarah's rent + David's rent > Dan's rent, increase Dan's rent to 1200
const rents = building.numberOfRoomsAndRent;
if (rents.sarah[1] + rents.david[1] > rents.dan[1]) {
  rents.dan[1] = 1200;
}
console.log(`Dan's rent is now ${rents.dan[1]}`);


// ----------------------------------------------------------
// Exercise 5 : Family
// ----------------------------------------------------------
const family = {
  father: "David",
  mother: "Sarah",
  son: "Tom",
  daughter: "Lea",
};

for (const key in family) {
  console.log(key);
}

for (const key in family) {
  console.log(family[key]);
}


// ----------------------------------------------------------
// Exercise 6 : Rudolf
// ----------------------------------------------------------
const details = {
  my: "name",
  is: "Rudolf",
  the: "reindeer",
};

let sentence = "";
for (const key in details) {
  sentence += `${key} ${details[key]} `;
}
console.log(sentence.trim()); // "my name is Rudolf the reindeer"


// ----------------------------------------------------------
// Exercise 7 : Secret Group
// ----------------------------------------------------------
const names = ["Jack", "Philip", "Sarah", "Amanda", "Bernard", "Kyle"];

const firstLetters = [];
for (const name of names) {
  firstLetters.push(name[0]);
}
const societyName = firstLetters.sort().join("");
console.log(societyName); // "ABJKPS"
