// ==========================================================
// Week 4 - Day 1 - Exercises XP (Advanced TypeScript)
// ==========================================================


// ----------------------------------------------------------
// Exercise 1: Class with Access Modifiers
// ----------------------------------------------------------
class Employee {
  private name: string;
  private salary: number;
  public position: string;
  protected department: string;

  constructor(name: string, salary: number, position: string, department: string) {
    this.name = name;
    this.salary = salary;
    this.position = position;
    this.department = department;
  }

  public getEmployeeInfo(): string {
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
  readonly id: number;
  public name: string;
  public price: number;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  getProductInfo(): string {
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
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  makeSound(): string {
    return "Some generic sound";
  }
}

class Dog extends Animal {
  makeSound(): string {
    return "bark";
  }
}

const dog = new Dog("Rex");
console.log(`${dog.name} says ${dog.makeSound()}`); // Rex says bark


// ----------------------------------------------------------
// Exercise 4: Static Properties and Methods
// ----------------------------------------------------------
class Calculator {
  static add(a: number, b: number): number {
    return a + b;
  }

  static subtract(a: number, b: number): number {
    return a - b;
  }
}

console.log(Calculator.add(10, 5));      // 15
console.log(Calculator.subtract(10, 5)); // 5


// ----------------------------------------------------------
// Exercise 5: Extending Interfaces with Optional and Readonly Properties
// ----------------------------------------------------------
interface User {
  readonly id: number;
  name: string;
  email: string;
}

interface PremiumUser extends User {
  membershipLevel?: string;
}

function printUserDetails(user: PremiumUser): void {
  console.log(`ID: ${user.id}`);
  console.log(`Name: ${user.name}`);
  console.log(`Email: ${user.email}`);
  console.log(`Membership level: ${user.membershipLevel ?? "Standard"}`);
}

const premiumUser: PremiumUser = {
  id: 1,
  name: "Bob",
  email: "bob@example.com",
  membershipLevel: "Gold",
};

const regularUser: PremiumUser = {
  id: 2,
  name: "Carol",
  email: "carol@example.com",
};

printUserDetails(premiumUser);
printUserDetails(regularUser);
