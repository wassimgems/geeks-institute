
const products = require("./products");

function findProduct(productName) {
  const normalizedQuery = productName.trim().toLowerCase();
  return products.find(
    (product) => product.name.toLowerCase() === normalizedQuery
  );
}

function printProductDetails(productName) {
  const product = findProduct(productName);

  if (!product) {
    console.log(`Product "${productName}" not found.`);
    return;
  }

  console.log(
    `Name: ${product.name} | Price: $${product.price} | Category: ${product.category}`
  );
}


printProductDetails("Laptop");
printProductDetails("Coffee Mug");
printProductDetails("notebook");
printProductDetails("Headphones");