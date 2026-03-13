const person = {
    name: 'Limonn',
    age: 22,
    profession: 'Web Developer',
    address: {
        city: 'Dhaka',
        country: 'Bangladesh'
    }
};
//Javascript Built in Object Method
console.log(Object.values(person));//object values
console.log(Object.keys(person));//object keys
console.log(Object.entries(person));//object entries
console.log(Object.freeze(person));//freeze object
console.log(Object.isFrozen(person));//check object is frozen or not
console.log(Object.seal(person));//seal object
console.log(Object.isSealed(person));//check object is sealed or not
delete person.age;//delete object property

console.log(person);
console.log(person.name);
console.log(person.age);
console.log(person.profession);
console.log(person.address.city);
console.log(person.address.country);

const person2 = {
    name: 'Limonn',
    age: 22,
    profession: 'Web Developer',
    address: {
        city: 'Dhaka',
        country: 'Bangladesh'
    }
};

const person3 = { ...person2 };
console.log(person3);   


//Loop through object Using for in loop
for (const key in person) {
    console.log(key, person[key]);
}
//Loop through object Using for of loop
for (const key of Object.keys(person)) {
    console.log(key, person[key]);
}

//Loop through object Using for of loop with entries
for (const [key, value] of Object.entries(person)) {
    console.log(key, value);
}