class vehicle {
    constructor(name, maker) {
        this.name = name;
        this.maker = maker;
    }
    display() {
        console.log(`The name of the vehicle is ${this.name} and the maker is ${this.maker}`);
    }
}

class car extends vehicle {
    constructor(name, maker, model) {
        super(name, maker);
        this.model = model;
    }
    display() {
        super.display();
        console.log(`The model of the car is ${this.model}`);
    }
}

let myCar = new car("Mustang", "Ford", "GT");
myCar.display();            

// Prototype-based inheritance
function Vehicle(name, maker) {
    this.name = name;
    this.maker = maker;
}       
Vehicle.prototype.display = function() {
    console.log(`The name of the vehicle is ${this.name} and the maker is ${this.maker}`);
};

function Car(name, maker, model) {
    Vehicle.call(this, name, maker);
    this.model = model;
}
Car.prototype = Object.create(Vehicle.prototype);
Car.prototype.constructor = Car;
Car.prototype.display = function() {
    Vehicle.prototype.display.call(this);
    console.log(`The model of the car is ${this.model}`);
};

let myCar2 = new Car("Mustang", "Ford", "GT");
myCar2.display();   
