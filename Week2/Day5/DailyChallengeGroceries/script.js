// ==========================================================
// Week 2 - Day 5 - Daily challenge: Groceries
// ==========================================================

let client = "John";

const groceries = {
  fruits: ["pear", "apple", "banana"],
  vegetables: ["tomatoes", "cucumber", "salad"],
  totalPrice: "20$",
  other: {
    paid: true,
    meansOfPayment: ["cash", "creditCard"],
  },
};

// Console.log the 3 fruits with forEach
const displayGroceries = () => {
  groceries.fruits.forEach((fruit) => console.log(fruit));
};

const cloneGroceries = () => {
  // user is a copy of client
  let user = client;

  // Changing client does NOT change user:
  // strings are primitive values, they are passed (copied) by value.
  client = "Betty";
  console.log(user);   // John
  console.log(client); // Betty

  // shopping is equal to groceries
  const shopping = groceries;

  // Changing totalPrice IS visible in shopping:
  // objects are passed by reference, so shopping and groceries
  // point to the same object in memory.
  groceries.totalPrice = "35$";
  console.log(shopping.totalPrice); // 35$

  // Changing paid IS also visible in shopping:
  // other is a nested object of the same referenced object.
  groceries.other.paid = false;
  console.log(shopping.other.paid); // false
};

displayGroceries();
cloneGroceries();
