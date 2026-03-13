//var

// const and let

const countryName = 'Bangladesh';

let age = 22;

age = 23;

//Template String
console.log(`I am ${age} years old and I am from ${countryName}`);

// Arrow Function

function sum(num1, num2) {
    return num1 + num2;
}
const sum2 = (num1, num2) => num1 + num2;

const sum3 = (num1, num2) => {
    const result = num1 + num2;
    return result;
}