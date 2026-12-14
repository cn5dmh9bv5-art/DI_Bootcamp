// Exercise 1: require the products and search a product by name
const products = require("./products.js");

function findProduct(productName) {
  const product = products.find(
    (item) => item.name.toLowerCase() === productName.toLowerCase()
  );

  if (product) {
    console.log(`${product.name} - $${product.price} - Category: ${product.category}`);
  } else {
    console.log(`Product "${productName}" not found.`);
  }
  return product;
}

findProduct("Laptop");
findProduct("coffee mug");
findProduct("Phone");
