const asyncFunction = async () => {
    // Simulate an asynchronous operation
    const result = await someAsyncOperation();
    return result;
};      

function someAsyncOperation() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Async operation complete');
        }, 2000);
    });
}

asyncFunction().then(result => {
    console.log(result); // Output: Async operation complete
});
 //sync code
console.log('This is synchronous code');    

