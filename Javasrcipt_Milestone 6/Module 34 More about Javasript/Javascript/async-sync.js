const fetchData = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        const data = await response.json();
        console.log('Data received:', data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
};

fetchData();

const fetchWithError = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/invalid-url');
        const data = await response.json();
        console.log('Data received:', data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
};

fetchWithError();   

const urls = ['https://jsonplaceholder.typicode.com/posts/1',
    'https://jsonplaceholder.typicode.com/posts/2',
    'https://jsonplaceholder.typicode.com/posts/3'];        



const fetchAllData = async () => {
    try {
        const results = await Promise.all(urls.map(url => fetch(url).then(res => res.json())));
        console.log('All data received:', results);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

fetchAllData();

//sync code
console.log('This is synchronous code');      

const data = await fetch('https://jsonplaceholder.typicode.com/posts/1').then(res => res.json());
console.log('Data received:', data);

//async code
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