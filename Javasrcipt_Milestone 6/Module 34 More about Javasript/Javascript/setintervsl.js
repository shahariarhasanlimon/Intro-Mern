console.log('This is synchronous code');

setTimeout(() => {
    console.log('This is asynchronous code');
}, 2000);

console.log('This will log before the asynchronous code');

async function fetchDataWithAsync() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        const data = await response.json();
        console.log('Data received:', data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

fetchDataWithAsync();


console.log('This will log after the asynchronous code is initiated but before it completes');  
console.log('This is still synchronous code');
setTimeout(() => {
    console.log('This is another asynchronous code');
}, 1000);

console.log('End of synchronous code');
console.log('This will log before the asynchronous code completes');
