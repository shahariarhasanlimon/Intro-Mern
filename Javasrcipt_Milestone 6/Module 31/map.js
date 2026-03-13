const numbers = [1, 2, 3, 4, 5];

// Using map to create a new array with each number squared
const squaredNumbers = numbers.map(num => num * num);

console.log(squaredNumbers); // [1, 4, 9, 16, 25]

// Using map to create a new array of objects with the original number and its square
const numberObjects = numbers.map(num => ({ original: num, squared: num * num }));

console.log(numberObjects);
// [
//   { original: 1, squared: 1 },
//   { original: 2, squared: 4 },
//   { original: 3, squared: 9 },
//   { original: 4, squared: 16 },
//   { original: 5, squared: 25 }
// ]    

// Using map to create a new array of strings from an array of objects
const people = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 },
    { name: 'Charlie', age: 35 }
];

const names = people.map(person => person.name);

console.log(names); // ['Alice', 'Bob', 'Charlie']  

// Using map to create a new array of ages from an array of objects
const ages = people.map(person => person.age);

console.log(ages); // [25, 30, 35]

// Using map to create a new array of greetings from an array of objects
const greetings = people.map(person => `Hello, my name is ${person.name} and I am ${person.age} years old.`);

console.log(greetings);
// [
//   'Hello, my name is Alice and I am 25 years old.',
//   'Hello, my name is Bob and I am 30 years old.',
//   'Hello, my name is Charlie and I am 35 years old.'
// ]

 

