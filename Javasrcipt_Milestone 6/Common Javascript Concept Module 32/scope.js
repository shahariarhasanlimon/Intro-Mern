//Block scope global scope simple understanding of Hoisting

var a = 10;
console.log(a); // Output: 10

function test() {
    console.log(a); // Output: undefined (due to hoisting)
    var a = 20;
    console.log(a); // Output: 20
}

test();
console.log(a); // Output: 10 (global variable remains unchanged)

// In the above code, the variable 'a' is declared using 'var' inside the function 'test'. Due to hoisting, the declaration of 'a' is moved to the top of the function scope, but its assignment remains in place. Therefore, when we try to access 'a' before its assignment, it returns 'undefined'. After the assignment, it returns the value 20. The global variable 'a' remains unaffected by the local variable inside the function.     


function sum(a, b) {
    const result = a + b;

    if (true){
        const result = a * b; // This 'result' is a different variable due to block scope
        console.log("Inside block:", result); // Output: Inside block: 50 (5 * 10)
    }
}

console.log(sum(5, 10)); // Output: 15

// In this example, the function 'sum' is defined to take two parameters 'a' and 'b', and it returns their sum. When we call 'sum(5, 10)', it returns 15, which is the result of adding 5 and 10 together.  


//Hoistiong
console.log(x); // Output: undefined (due to hoisting)
var x = 5;
console.log(x); // Output: 5

// In this code, the variable 'x' is declared using 'var'. Due to hoisting, the declaration of 'x' is moved to the top of the scope, but its assignment remains in place. Therefore, when we try to access 'x' before its assignment, it returns 'undefined'. After the assignment, it returns the value 5.
