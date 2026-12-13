"use strict";
// ==========================================================
// Week 4 - Day 1 - Exercises XP (Advanced TypeScript)
// ==========================================================
// ----------------------------------------------------------
// Exercise 1: Class with Access Modifiers
// ----------------------------------------------------------
class Employee {
    constructor(name, salary, position, department) {
        this.name = name;
        this.salary = salary;
        this.position = position;
        this.department = department;
    }
    getEmployeeInfo() {
        return `Name: ${this.name}, Position: ${this.position}`;
    }
}
const employee = new Employee("Alice", 5000, "Developer", "IT");
console.log(employee.getEmployeeInfo()); // Name: Alice, Position: Developer
// console.log(employee.salary);  // Error: 'salary' is private
// console.log(employee.department); // Error: 'department' is protected
// ----------------------------------------------------------
// Exercise 2: Readonly Properties in a Class
// ----------------------------------------------------------
class Product {
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
    getProductInfo() {
        return `Product: ${this.name}, Price: $${this.price}`;
    }
}
const laptop = new Product(1, "Laptop", 1200);
console.log(laptop.getProductInfo()); // Product: Laptop, Price: $1200
// laptop.id = 2;
// Error: Cannot assign to 'id' because it is a read-only property.
// The TypeScript compiler refuses to modify a readonly property after initialization.
// ----------------------------------------------------------
// Exercise 3: Class Inheritance
// ----------------------------------------------------------
class Animal {
    constructor(name) {
        this.name = name;
    }
    makeSound() {
        return "Some generic sound";
    }
}
class Dog extends Animal {
    makeSound() {
        return "bark";
    }
}
const dog = new Dog("Rex");
console.log(`${dog.name} says ${dog.makeSound()}`); // Rex says bark
// ----------------------------------------------------------
// Exercise 4: Static Properties and Methods
// ----------------------------------------------------------
class Calculator {
    static add(a, b) {
        return a + b;
    }
    static subtract(a, b) {
        return a - b;
    }
}
console.log(Calculator.add(10, 5)); // 15
console.log(Calculator.subtract(10, 5)); // 5
function printUserDetails(user) {
    console.log(`ID: ${user.id}`);
    console.log(`Name: ${user.name}`);
    console.log(`Email: ${user.email}`);
    console.log(`Membership level: ${user.membershipLevel ?? "Standard"}`);
}
const premiumUser = {
    id: 1,
    name: "Bob",
    email: "bob@example.com",
    membershipLevel: "Gold",
};
const regularUser = {
    id: 2,
    name: "Carol",
    email: "carol@example.com",
};
printUserDetails(premiumUser);
printUserDetails(regularUser);
