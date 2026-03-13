// increment
let age = 30; // This variable is defined in the global scope

function increment() {
    age++; // This modifies the global variable 'age'
    console.log(age);
}

increment(); // Output: 31
increment(); // Output: 32
console.log(age); // Output: 32

// In this example, the 'increment' function modifies the global variable 'age' each time it is called. The changes to 'age' persist across function calls, demonstrating how variables defined in the global scope can be accessed and modified by functions.      