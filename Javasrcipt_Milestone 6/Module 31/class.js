class Product {

    constructor(name, price, brand) {
        this.name = name;
        this.price = price;
        this.brand = brand;
        console.log(name, price, brand);
    }

    details() {
        console.log(`ami ${this.name}, price is $${this.price}, brand is ${this.brand} `);
    }

    // price() {
    //     console.log("The price of the product is $100");
    // }
}

const iphone = new Product("iPhone", 1000, "Apple");  
 const xiaomi = new Product("Xiaomi", 500, "Xiaomi");

// const iphone = new Product();
// iphone.details(); // This is a product class
// iphone.price(); // The price of the product is $100
// console.log(iphone.Malik); // Gias uddin    

// const laptop = new Product();
// laptop.details(); // This is a product class
// laptop.price(); // The price of the product is $100
// console.log(laptop.Malik); // Gias uddin

