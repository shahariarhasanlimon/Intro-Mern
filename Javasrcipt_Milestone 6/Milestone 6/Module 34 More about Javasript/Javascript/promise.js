// const fetchData = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const data = { name: 'John', age: 30 };
//             resolve(data);
//         }, 2000);
//     });
// }

// fetchData()
//     .then(data => {
//         console.log('Data received:', data);
//     })
//     .catch(error => {
//         console.error('Error:', error);
//     }); 

// // Example of a promise that rejects
// const fetchWithError = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject('Failed to fetch data');
//         }, 2000);
//     });
// }

// fetchWithError()
//     .then(data => {
//         console.log('Data received:', data);
//     })
//     .catch(error => {
//         console.error('Error:', error);
//     });

const url = ['https://jsonplaceholder.typicode.com/posts/1',
    'https://jsonplaceholder.typicode.com/posts/2',
    'https://jsonplaceholder.typicode.com/posts/3'];

Promise.all(url.map(url => fetch(url).then(res => res.json())))
    .then(results => {
        console.log('All data received:', results);
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });    