const hena = {
    name: 'Hena',
    age: 22,
    profession: 'student',
    country: 'Bangladesh'
    friends: ['Tom Hanks', 'Tom Cruise', 'Tom Brady', 'Tom Solaiman'] 
    status: 'single'  
}
// const heaStatus = hena.status;
// const heaFriends = hena.friends;
// console.log(heaStatus);
// console.log(heaFriends);

// const {status, friends} = hena;
// console.log(status);
// console.log(friends);

// const {name, age} = hena;
// console.log(name);
// console.log(age);

// Distructuring with default value
const {name, age, salary=5000} = hena;
console.log(name);
console.log(age);
console.log(salary);

//Array distructureing
const friends = ['Tom Hanks', 'Tom Cruise', 'Tom Brady', 'Tom Solaiman'];
const [firstFriend, secondFriend, ...restFriends] = friends;
console.log(firstFriend);
console.log(secondFriend);
console.log(restFriends);