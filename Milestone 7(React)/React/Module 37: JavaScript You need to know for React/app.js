//37-1 Six JavaScript Fundamentals that you need to know


//Reassigning a variable
let name = "John Doe";
name = "Jane";

//Using const for constants
const PI = 3.14;

//Using template literals
const greeting = `Hello, ${name}!`;

//Arrow functions
const add = (a, b) => a + b;

//Destructuring assignment
const person = { name: "Alice", age: 30 };
const { name: personName, age: personAge } = person;

//Spread operator
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
arr2.push(6); // arr2 is now [1, 2, 3, 4, 5, 6]
arr2.pop(); // arr2 is now [1, 2, 3, 4, 5]
arr2.shift(); // arr2 is now [2, 3, 4, 5]
arr2.unshift(0); // arr2 is now [0, 2, 3, 4, 5]
console.log(arr2.splice(0, 1)); // arr2 is now [2, 3, 4, 5] 

console.log(arr1[1]); // Output: Jane
console.log(arr2[3]); // Output: 4

//Using let and const for block scope
if (true) {
    let blockScoped = "I am block scoped";
    const blockConstant = "I am also block scoped";
    console.log(blockScoped); // Output: I am block scoped
    console.log(blockConstant); // Output: I am also block scoped
}
// console.log(blockScoped); // Error: blockScoped is not defined
// console.log(blockConstant); // Error: blockConstant is not defined   

const number = 20;

if (number >= 20  && number <= 30) {
    console.log("Yes");
}
else {
    console.log("No");
}

//loop
for (let i = 0; i < 5; i++) {
    const element = i [index];
    console.log(element);
}    

//function
function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet("Alice")); // Output: Hello, Alice!

const friends = {
    name: "Alice",
    age: 30,
    greet() {
        return `Hello, ${this.name}!`;
    }
}
console.log(friends.greet()); // Output: Hello, Alice!