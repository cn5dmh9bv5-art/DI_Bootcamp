// ==========================================================
// Week 3 - Day 2 - Exercises XP
// ==========================================================


// ----------------------------------------------------------
// Exercise 1 : Location
// ----------------------------------------------------------
const person = {
  name: "John Doe",
  age: 25,
  location: {
    country: "Canada",
    city: "Vancouver",
    coordinates: [49.2827, -123.1207],
  },
};

const { name, location: { country, city, coordinates: [lat, lng] } } = person;

console.log(`I am ${name} from ${city}, ${country}. Latitude(${lat}), Longitude(${lng})`);
// Output: I am John Doe from Vancouver, Canada. Latitude(49.2827), Longitude(-123.1207)
// The nested destructuring extracts name, then country and city from location,
// and the two values of the coordinates array into lat and lng.


// ----------------------------------------------------------
// Exercise 2 : Display Student Info
// ----------------------------------------------------------
function displayStudentInfo({ first, last }) {
  return `Your full name is ${first} ${last}`;
}

console.log(displayStudentInfo({ first: "Elie", last: "Schoppik" }));
// Output: Your full name is Elie Schoppik


// ----------------------------------------------------------
// Exercise 3 : User & id
// ----------------------------------------------------------
const users = { user1: 18273, user2: 92833, user3: 90315 };

// 1. Turn the object into an array
const usersArray = Object.entries(users);
console.log(usersArray);
// [ [ 'user1', 18273 ], [ 'user2', 92833 ], [ 'user3', 90315 ] ]

// 2. Multiply each ID by 2
const doubledIds = usersArray.map(([user, id]) => [user, id * 2]);
console.log(doubledIds);
// [ [ 'user1', 36546 ], [ 'user2', 185666 ], [ 'user3', 180630 ] ]


// ----------------------------------------------------------
// Exercise 4 : Person class
// ----------------------------------------------------------
class Person {
  constructor(name) {
    this.name = name;
  }
}

const member = new Person("John");
console.log(typeof member);
// Output: "object"
// An instance created with "new" from a class is an object.


// ----------------------------------------------------------
// Exercise 5 : Dog class
// ----------------------------------------------------------
class Dog {
  constructor(name) {
    this.name = name;
  }
}

// Answer: option 2 is the only one that works.
// - Option 1 and 4: "this" is used before calling super() -> ReferenceError.
// - Option 3: super(name) is called with "name" which is not a parameter
//   of the constructor, so the dog doesn't get its name.
// - Option 2: calls super(name) first, then sets this.size.
class Labrador extends Dog {
  constructor(name, size) {
    super(name);
    this.size = size;
  }
}

const rex = new Labrador("Rex", "large");
console.log(rex); // Labrador { name: 'Rex', size: 'large' }


// ----------------------------------------------------------
// Exercise 6 : Challenges
// ----------------------------------------------------------
console.log([2] === [2]); // false -> two different arrays in memory
console.log({} === {});   // false -> two different objects in memory

const object1 = { number: 5 };
const object2 = object1;
const object3 = object2;
const object4 = { number: 5 };

object1.number = 4;
console.log(object2.number); // 4 -> object2 points to the same object as object1
console.log(object3.number); // 4 -> object3 also points to that same object
console.log(object4.number); // 5 -> object4 is a different object

class Animal {
  constructor(name, type, color) {
    this.name = name;
    this.type = type;
    this.color = color;
  }
}

class Mammal extends Animal {
  sound(animalSound) {
    return `${animalSound} I'm a ${this.type}, named ${this.name} and I'm ${this.color}`;
  }
}

const farmerCow = new Mammal("Lily", "cow", "brown and white");
console.log(farmerCow.sound("Moooo"));
// Output: Moooo I'm a cow, named Lily and I'm brown and white
