//37-6 (advanced) truthy, false Ternary operator, shortcut and or

//Using truthy and falsy values in JavaScript
const value1 = 0; // falsy
const value2 = ""; // falsy
const value3 = null; // falsy
const value4 = undefined; // falsy
const value5 = NaN; // falsy
const value6 = false; // falsy

//Using Truthy values
const value7 = 1; // truthy
const value8 = "Hello"; // truthy
const value9 = []; // truthy
const value10 = {}; // truthy
const value11 = true; // truthy

console.log(Boolean(value1)); // Output: false
console.log(Boolean(value2)); // Output: false
console.log(Boolean(value3)); // Output: false
console.log(Boolean(value4)); // Output: false
console.log(Boolean(value5)); // Output: false
console.log(Boolean(value6)); // Output: false

//Using the ternary operator for conditional expressions
const age = 18;
const canVote = age >= 18 ? "Yes, you can vote!" : "No, you cannot vote.";
console.log(canVote); // Output: Yes, you can vote!

//Using logical OR (||) and logical AND (&&) for short-circuit evaluation
const userInput = "";
const defaultValue = "Default Value";
const result = userInput || defaultValue; // If userInput is falsy, use defaultValue
console.log(result); // Output: Default Value

const isLoggedIn = true;
const welcomeMessage = isLoggedIn && "Welcome back!"; // If isLoggedIn is truthy, return the welcome message
console.log(welcomeMessage); // Output: Welcome back!       
