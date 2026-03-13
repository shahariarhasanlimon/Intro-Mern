//Object

const person = {
    name: 'John',
    age: 30,
    // greet: function() {
    //     console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    // }
};

console.log(Object.keys(person)); // ['name', 'age']
console.log(Object.values(person)); // ['John', 30]
console.log(Object.entries(person)); // [['name', 'John'], ['age', 30]]

//Using for...in loop to iterate over the properties of an object
for (let key in person) {
    console.log(`${key}: ${person[key]}`);
}

console.log(person.hasOwnProperty('name')); // true
console.log(person.hasOwnProperty('greet')); // false

//Using Object.assign to create a new object by copying properties from an existing object
const person2 = Object.assign({}, person);
console.log(person2); // { name: 'John', age: 30 }

//Using Object.freeze to make an object immutable
Object.freeze(person);
person.name = 'Jane'; // This will not change the name property
console.log(person.name); // 'John'

//Using Object.seal to prevent adding new properties to an object
Object.seal(person);
person.gender = 'male'; // This will not add a new property
console.log(person.gender); // undefined    

const numbers = [1, 2, 3, 4, 5];

//Using for...of loop to iterate over the elements of an array
for (let num of numbers) {
    console.log(num);
}

//Using Array.from to create a new array from an iterable object
const newNumbers = Array.from(numbers);
console.log(newNumbers); // [1, 2, 3, 4, 5]

//Using Array.isArray to check if a variable is an array
console.log(Array.isArray(numbers)); // true
console.log(Array.isArray(person)); // false   

