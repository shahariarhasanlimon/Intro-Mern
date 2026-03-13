//37-2 template string, arrow function, spread operator

//Using template literals
const name = "John";
const greeting = `Hello, ${name}!`;
console.log(greeting); // Output: Hello, John!

//Arrow functions
const add = (a, b) => a + b;
console.log(add(5, 3)); // Output: 8

const sum =(...rest) => {
    return rest.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4)); // Output: 10

//Spread operator
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2); // Output: [1, 2, 3, 4, 5]


 