const products = [
    {id: 1, name: 'Laptop', price: 1000},
    {id: 2, name: 'Phone', price: 500},
    {id: 3, name: 'Tablet', price: 300},
    {id: 4, name: 'Monitor', price: 200},
    {id: 5, name: 'Keyboard', price: 50}
];

const singleProduct = products.find(product => product.id === 3);
console.log(singleProduct); // {id: 3, name: 'Tablet', price: 300}  
const nonExistentProduct = products.find(product => product.id === 10);
console.log(nonExistentProduct); // undefined   


const expensiveProducts = products.filter(product => product.price > 300);
console.log(expensiveProducts);
// [
//   { id: 1, name: 'Laptop', price: 1000 },
//   { id: 2, name: 'Phone', price: 500 }
// ]

const firstExpensiveProduct = products.find(product => product.price > 300);
console.log(firstExpensiveProduct);
// { id: 1, name: 'Laptop', price: 1000 }

const allExpensiveProducts = products.filter(product => product.price > 300);
console.log(allExpensiveProducts);
// [
//   { id: 1, name: 'Laptop', price: 1000 },
//   { id: 2, name: 'Phone', price: 500 }
// ]            
