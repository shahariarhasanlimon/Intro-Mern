// Encapsulation & this keyword

// const person = {
//     name: 'John',
//     age: 30,
//     action: function() {
//         console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
//     }
// };

// person.action(); // Hello, my name is John and I am 30 years old.

// // Using this in a constructor function
// function Person(name, age) {
//     this.name = name;
//     this.age = age;
//     this.greet = function() {
//         console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
//     };
// }

// const person1 = new Person('Alice', 25);
// const person2 = new Person('Bob', 30);

// person1.greet(); // Hello, my name is Alice and I am 25 years old.
// person2.greet(); // Hello, my name is Bob and I am 30 years old.            


class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

const person1 = new Person('Alice', 25);
const person2 = new Person('Bob', 30);

person1.greet(); // Hello, my name is Alice and I am 25 years old.
person2.greet(); // Hello, my name is Bob and I am 30 years old.        


//Encapsulation in JavaScript can be achieved using classes and objects. It allows us to hide the internal details of an object and only expose a public interface for interacting with it. This helps to protect the data and maintain the integrity of the object. The `this` keyword is used to refer to the current instance of the object, allowing us to access its properties and methods.

const solimuddin = {
    #status: "active", // private property using # syntax and it is only accessible within the class
    name: "Solimuddin",
    age: 30,
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);

        action(){
            console.log(`My status is ${this.#status}`);
        }
    }
};
 const solim = new Person("Solimuddin", 30);

 console.log(solim.name); // Solimuddin
    console.log(solim.age); // 30

