//37-8 dot vs bracket notation

const person = {
    name: 'John',
    age: 30,
    job: 'Developer'
};

const propertyToAccess = person['age']; // Using bracket notation to access the 'age' property
console.log(propertyToAccess); // Output: 30


// Dot notation
console.log(person.name); // Output: John
console.log(person.age);  // Output: 30

// Bracket notation
console.log(person['job']); // Output: Developer

// Using variables with bracket notation
const key = 'name';
console.log(person[key]); // Output: John

// Adding new properties
person.country = 'USA'; // Using dot notation
person['city'] = 'New York'; // Using bracket notation

console.log(person.country); // Output: USA
console.log(person['city']); // Output: New York

// Deleting properties
delete person.age; // Using dot notation
delete person['job']; // Using bracket notation

console.log(person.age); // Output: undefined
console.log(person.job); // Output: undefined   

