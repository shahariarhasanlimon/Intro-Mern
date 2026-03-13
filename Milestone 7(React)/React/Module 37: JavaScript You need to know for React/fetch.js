//37-5 JSON, Fetch, keys, values, array add or remove using dots
//Using JSON to convert JavaScript objects to JSON strings and vice versa
const person = { name: "Alice", age: 30 };
const jsonString = JSON.stringify(person);
console.log(jsonString); // Output: {"name":"Alice","age":30}

const jsonObject = JSON.parse(jsonString);
console.log(jsonObject); // Output: { name: 'Alice', age: 30 }

//Using fetch to make an API call and handle the response
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(data => {
        console.log(data); // Output: { userId: 1, id: 1, title: '...', body: '...' }
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });

// //stringify and parse JSON
// const obj = { name: "John", age: 25 };
// const jsonString = JSON.stringify(obj);
// console.log(jsonString); // Output: {"name":"John","age":25}

// const jsonObject = JSON.parse(jsonString);
// console.log(jsonObject); // Output: { name: 'John', age: 25 }



//Using Object.keys and Object.values to get the keys and values of an object
const obj = { a: 1, b: 2, c: 3 };
const keys = Object.keys(obj);
const values = Object.values(obj);
console.log(keys); // Output: ['a', 'b', 'c']
console.log(values); // Output: [1, 2, 3]

//Using dot notation to add or remove properties from an object
const myObj = { name: "John", age: 25 };
myObj.city = "New York"; // Adding a new property
console.log(myObj); // Output: { name: 'John', age: 25, city: 'New York' }

delete myObj.age; // Removing a property
console.log(myObj); // Output: { name: 'John', city: 'New York' }       

