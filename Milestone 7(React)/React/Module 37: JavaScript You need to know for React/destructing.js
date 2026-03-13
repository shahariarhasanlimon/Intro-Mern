// //37-4 Array and object Destructuring

// //Using destructuring assignment to extract values from an array
// const arr = [1, 2, 3];
// const [first, second, third] = arr;
// console.log(first); // Output: 1
// console.log(second); // Output: 2
// console.log(third); // Output: 3

// //Using destructuring assignment to extract values from an object
// const person = { name: "Alice", age: 30 };
// const { name, age } = person;
// console.log(name); // Output: Alice
// console.log(age); // Output: 30

// //Using destructuring assignment with default values
// const arr2 = [1];
// const [a, b = 2] = arr2;
// console.log(a); // Output: 1
// console.log(b); // Output: 2

// const person2 = { name: "Bob" };
// const { name: personName, age: personAge = 25 } = person2;
// console.log(personName); // Output: Bob
// console.log(personAge); // Output: 25

// //Using destructuring assignment in function parameters
// function greet({ name, age }) {
//     return `Hello, ${name}! You are ${age} years old.`;
// }

// const person3 = { name: "Charlie", age: 35 };
// console.log(greet(person3)); // Output: Hello, Charlie! You are 35 years old.

// //Using destructuring assignment with nested objects
// const person4 = {
//     name: "David",
//     age: 40,
//     address: {
//         city: "New York",
//         country: "USA"
//     }
// };

//Destructuring nested objects with renaming
const { name: personName1, address: { city, country } } = person4;
console.log(personName1); // Output: David
console.log(city); // Output: New York
console.log(country); // Output: USA        

// //destructuring nested objects
// const { name: personName2, address: { city, country } } = person4;
// console.log(personName2); // Output: David
// console.log(city); // Output: New York
// console.log(country); // Output: USA
// const friends = ["Alice", "Bob", "Charlie"];

// const [element1, element2, element3] = friends;

// console.log(element1, element2, element3); // Output: Alice Bob Charlie

