//(...)=spread operator
const ages = [12, 14, 16, 17];
const ages2 = [15, 18, 20];
const allAges = [...ages, ...ages2];
console.log(allAges);

const business = 650;
const minister = 450;
const sochib = 250;
const maximum = Math.max(business, minister, sochib);
console.log(maximum);

const numbers = [23, 45, 67, 89];
const largest = Math.max(...numbers);
console.log(largest);   

const friends = ['Tom Hanks', 'Tom Cruise', 'Tom Brady', 'Tom Solaiman'];
const friends2 = ['Tom Holland', 'Tom Hardy'];
const allFriends = [...friends, ...friends2];
console.log(allFriends);

// let arr=[1, 2, 3];
// console.log(Math.max(...arr));