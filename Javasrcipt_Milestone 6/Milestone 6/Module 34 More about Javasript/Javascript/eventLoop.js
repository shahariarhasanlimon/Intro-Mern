function a() {
    b();
    console.log('I am a');
}

function b() {
    c();
    console.log('I am b');
}

setTimeout(() => {
    console.log('This is asynchronous code');
}, 3000);


function c() {
    d(); 
    console.log('I am c');
}

function d() {
    e();
    console.log('I am d');
}
 function e() {
    console.log('I am e');
}

a();