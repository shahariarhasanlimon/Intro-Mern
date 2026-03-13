//37-3 Array methods map filter find forEach

//Using array methods to manipulate and access data in an array of objects
const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Tablet", price: 300 }
];

//Using map to create a new array of product names
const productNames = products.map(product => product.name);
console.log(productNames); // Output: ["Laptop", "Phone", "Tablet"]

//Using filter to create a new array of products with price greater than 400
const expensiveProducts = products.filter(product => product.price > 400);
console.log(expensiveProducts); // Output: [{ id: 1, name: "Laptop", price: 1000 }, { id: 2, name: "Phone", price: 500 }]

//Using find to get the first product with price less than 400
const cheapProduct = products.find(product => product.price < 400);
console.log(cheapProduct); // Output: { id: 3, name: "Tablet", price: 300 }

//Using forEach to log each product's name and price
products.forEach(product => {
    console.log(`${product.name}: $${product.price}`);
});
// Output:
// Laptop: $1000
// Phone: $500
// Tablet: $300 

