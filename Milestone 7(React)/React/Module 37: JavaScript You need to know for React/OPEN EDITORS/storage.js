// //37-7 Explore Local storage and session storage with JSON
// //Using localStorage to store and retrieve data
// localStorage.setItem('name', 'John');
// const nameFromLocalStorage = localStorage.getItem('name');
// console.log(nameFromLocalStorage); // Output: John

// //Using sessionStorage to store and retrieve data
// sessionStorage.setItem('age', '30');
// const ageFromSessionStorage = sessionStorage.getItem('age');
// console.log(ageFromSessionStorage); // Output: 30

// //Using JSON to store and retrieve complex data structures in localStorage
// const person = { name: "Alice", age: 30 };
// localStorage.setItem('person', JSON.stringify(person));

// const personFromLocalStorage = JSON.parse(localStorage.getItem('person'));
// console.log(personFromLocalStorage); // Output: { name: 'Alice', age: 30 }

// //Using JSON to store and retrieve complex data structures in sessionStorage
// const products = [
//     { id: 1, name: "Laptop", price: 1000 },
//     { id: 2, name: "Phone", price: 500 },
//     { id: 3, name: "Tablet", price: 300 }
// ];

// sessionStorage.setItem('products', JSON.stringify(products));

// const productsFromSessionStorage = JSON.parse(sessionStorage.getItem('products'));
// console.log(productsFromSessionStorage); 
// // Output: [{ id: 1, name: "Laptop", price: 1000 }, { id: 2, name: "Phone", price: 500 }, { id: 3, name: "Tablet", price: 300 }]    

//Using localStorage to store and retrieve data with a form
const handleAddToStorage = () => {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    localStorage.setItem('name', JSON.stringify(name));
    localStorage.setItem('email', JSON.stringify(email));
    alert('Name and email added to localStorage!');
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
}

//Using sessionStorage to store and retrieve data with a form
const handleAddToSessionStorage = () => {
    const age = document.getElementById('age').value;
    const name = document.getElementById('name').value;
    sessionStorage.setItem('age', JSON.stringify(age));
    sessionStorage.setItem('name', JSON.stringify(name));
    alert('Age and name added to sessionStorage!');
    document.getElementById('age').value = '' ;
    document.getElementById('name').value = '' ;
}

//get data from localStorage and sessionStorage
const handleGetFromStorage = () => {
    const name = JSON.parse(localStorage.getItem('name'));
    const email = JSON.parse(localStorage.getItem('email'));
    alert(`Name: ${name}, Email: ${email}`);
}

const handleGetFromSessionStorage = () => {
    const age = JSON.parse(sessionStorage.getItem('age'));
    const name = JSON.parse(sessionStorage.getItem('name'));
    alert(`Name: ${name}, Age: ${age}`);
}   
