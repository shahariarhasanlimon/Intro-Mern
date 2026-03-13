//Callback function and pass different functions
function greet(name) {
    return `Hello, ${name}!`;
}

function farewell(name) {
    return `Goodbye, ${name}!`;
}

function processName(name, callback) {
    return callback(name);
}

console.log(processName("Alice", greet)); // Output: Hello, Alice!
console.log(processName("Bob", farewell)); // Output: Goodbye, Bob!

// In this code, we have defined two functions, 'greet' and 'farewell', which take a name as an argument and return a greeting or farewell message, respectively. The 'processName' function takes a name and a callback function as arguments and calls the callback function with the provided name. This allows us to pass different functions to 'processName' to achieve different results based on the callback provided.