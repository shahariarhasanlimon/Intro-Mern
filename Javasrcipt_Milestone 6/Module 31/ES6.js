//const and let
const a = 10;
let b = 20;

console.log(a); // 10
console.log(b); // 20

const person = {
    name: 'John',
    age: 30
};

const {name, age} = person;

// Array destructuring
const friends = ['Alice', 'Bob', 'Charlie'];
const [friend1, friend2, friend3] = friends;

//spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArr = [...arr1, ...arr2];


