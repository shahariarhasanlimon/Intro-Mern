const age = 25;

localStorage.setItem('age', age);

const storedAge = localStorage.getItem('age');
console.log(storedAge); // Output: 25

localStorage.removeItem('age');

const removedAge = localStorage.getItem('age');
console.log(removedAge); // Output: null

localStorage.setItem('name', 'John Doe');           

const storedName = localStorage.getItem('name');
console.log(storedName); // Output: John Doe

localStorage.clear();

const clearedName = localStorage.getItem('name');
console.log(clearedName); // Output: null

const user = {
    name: 'Alice',
    age: 30,
    city: 'New York'
};

localStorage.setItem('user', JSON.stringify(user));

const storedUser = localStorage.getItem('user');
const parsedUser = JSON.parse(storedUser);
console.log(parsedUser); // Output: { name: 'Alice', age: 30, city: 'New York' }


//button click event diye data save, load, clear korar jonno code


const savedata = {
    name: 'Bob',
    age: 28,
    city: 'Los Angeles'
};

function saveData() {
    localStorage.setItem('savedata', JSON.stringify(savedata));
}

function loadData() {
    const storedData = localStorage.getItem('savedata');
    if (storedData) {
        const parsedData = JSON.parse(storedData);
        console.log(parsedData);
    } else {
        console.log('No data found');
    }
}

function clearData() {
    localStorage.removeItem('savedata');
}       


//How to set and get objects to local storage

const person = {
    name: 'Charlie',
    age: 35,
    city: 'Chicago'
};

localStorage.setItem('person', JSON.stringify(person));

const storedPerson = localStorage.getItem('person');
const parsedPerson = JSON.parse(storedPerson);
console.log(parsedPerson); // Output: { name: 'Charlie', age: 35, city: 'Chicago' } 


