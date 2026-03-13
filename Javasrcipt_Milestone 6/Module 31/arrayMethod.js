//Foreach
const arr = [1, 2, 3, 4, 5];

// Using forEach to log each element in the array
arr.forEach(num => console.log(num));

// Using forEach to calculate the sum of all elements in the array
let sum = 0;
arr.forEach(num => sum += num);
console.log(sum); // 15

// Using forEach to create a new array with each element multiplied by 2
const doubledArr = [];
arr.forEach(num => doubledArr.push(num * 2));
console.log(doubledArr); // [2, 4, 6, 8, 10]

// Using forEach to log the index and value of each element in the array
arr.forEach((num, index) => console.log(`Index: ${index}, Value: ${num}`));
// Index: 0, Value: 1
// Index: 1, Value: 2
// Index: 2, Value: 3
// Index: 3, Value: 4
// Index: 4, Value: 5

// Using forEach to filter out even numbers and create a new array
const evenNumbers = [];
arr.forEach(num => {
    if (num % 2 === 0) {
        evenNumbers.push(num);
    }
});
console.log(evenNumbers); // [2, 4]



// Filter
const numbers = [1, 2, 3, 4, 5];

// Using filter to create a new array of even numbers
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2, 4]

// Using filter to create a new array of odd numbers
const oddNumbers = numbers.filter(num => num % 2 !== 0);
console.log(oddNumbers); // [1, 3, 5]

// Using filter to create a new array of numbers greater than 3
const greaterThanThree = numbers.filter(num => num > 3);
console.log(greaterThanThree); // [4, 5]

// Using filter to create a new array of numbers less than or equal to 3
const lessThanOrEqualToThree = numbers.filter(num => num <= 3);
console.log(lessThanOrEqualToThree); // [1, 2, 3]

// Using filter to create a new array of numbers that are multiples of 2 or 3
const multiplesOfTwoOrThree = numbers.filter(num => num % 2 === 0 || num % 3 === 0);
console.log(multiplesOfTwoOrThree); // [1, 2, 3, 4, 5]

// Using filter to create a new array of numbers that are not multiples of 2 or 3
const notMultiplesOfTwoOrThree = numbers.filter(num => num % 2 !== 0 && num % 3 !== 0);
console.log(notMultiplesOfTwoOrThree); // [1, 5]    

//Find
const numbers = [1, 2, 3, 4, 5];

// Using find to get the first even number in the array
const firstEven = numbers.find(num => num % 2 === 0);
console.log(firstEven); // 2

// Using find to get the first odd number in the array
const firstOdd = numbers.find(num => num % 2 !== 0);
console.log(firstOdd); // 1

// Using find to get the first number greater than 3
const firstGreaterThanThree = numbers.find(num => num > 3);
console.log(firstGreaterThanThree); // 4

// Using find to get the first number less than or equal to 3
const firstLessThanOrEqualToThree = numbers.find(num => num <= 3);
console.log(firstLessThanOrEqualToThree); // 1

// Using find to get the first number that is a multiple of 2 or 3      

const firstMultipleOfTwoOrThree = numbers.find(num => num % 2 === 0 || num % 3 === 0);
console.log(firstMultipleOfTwoOrThree); // 1

// Using find to get the first number that is not a multiple of 2 or 3
const firstNotMultipleOfTwoOrThree = numbers.find(num => num % 2 !== 0 && num % 3 !== 0);
console.log(firstNotMultipleOfTwoOrThree); // 1

//Difference between forEach, filter, and find
const numbers = [1, 2, 3, 4, 5];

// forEach is used to execute a function for each element in the array, but it does not return a new array
numbers.forEach(num => console.log(num)); // Logs each number to the console

// filter is used to create a new array with all elements that pass a test implemented by the provided function
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2, 4]

// find is used to return the value of the first element in the array that satisfies the provided testing function
const firstEven = numbers.find(num => num % 2 === 0);
console.log(firstEven); // 2    


//From Programming Hero

const Products = [
    {id: 1, name: 'Laptop', price: 1000},
    {id: 2, name: 'Phone', price: 500},
    {id: 3, name: 'Tablet', price: 300},
    {id: 4, name: 'Monitor', price: 200},
    {id: 5, name: 'Keyboard', price: 50}
];

// Using forEach to log each product's name and price
Products.forEach(product => console.log(`${product.name}: $${product.price}`));

// Using filter to create a new array of products that cost more than $300
const expensiveProducts = Products.filter(product => product.price > 300);
console.log(expensiveProducts);

// Using find to get the first product that costs less than $100
const cheapProduct = Products.find(product => product.price < 100);
console.log(cheapProduct);

// Using map to create a new array of product names
const productNames = Products.map(product => product.name);
console.log(productNames);

// Using map to create a new array of product prices
const productPrices = Products.map(product => product.price);
console.log(productPrices);

// Using map to create a new array of products with a discount applied
const discountedProducts = Products.map(product => ({
    ...product,
    price: product.price * 0.9 // Apply a 10% discount
}));
console.log(discountedProducts);
