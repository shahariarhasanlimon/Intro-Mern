const person = {
    name: 'John',
    age: 30,
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
};

person.greet(); // Hello, my name is John and I am 30 years old.

// Adding a new property
person.city = 'New York';
console.log(person.city); // New York

// Modifying an existing property
person.age = 31;
console.log(person.age); // 31

// Deleting a property
delete person.city;
console.log(person.city); // undefined  
// 