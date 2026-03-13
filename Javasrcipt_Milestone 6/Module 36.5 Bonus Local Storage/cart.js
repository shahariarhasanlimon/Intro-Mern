// //A simple shopping cart to add product and quantity


// function addToCart(product, quantity) {
//     const cart = JSON.parse(localStorage.getItem('cart')) || [];
//     const existingProductIndex = cart.findIndex(item => item.product === product);
    
//     if (existingProductIndex !== -1) {
//         cart[existingProductIndex].quantity += quantity;
//     } else {
//         cart.push({ product, quantity });
//     }
    
//     localStorage.setItem('cart', JSON.stringify(cart));
// }

// function getCart() {
//     return JSON.parse(localStorage.getItem('cart')) || [];
// }

// function clearCart() {
//     localStorage.removeItem('cart');
// }

// // Example usage:
// addToCart('Apple', 3);
// addToCart('Banana', 2);
// addToCart('Apple', 1);

// console.log(getCart()); // Output: [{ product: 'Apple', quantity: 4 }, { product: 'Banana', quantity: 2 }]

// clearCart();
// console.log(getCart()); // Output: []

const handleAddToCart = () => {
    const productName = document.getElementById('productName');
    const productQuantity =document.getElementById('productQuantity');
    const name = productName .value;
    const quantity = productQuantity.value;

    displayProduct(name,quantity);

    productName.value = '';
    productQuantity.value = '';
}

const displayProduct=(productName,quantity)=>{
    const productContainer = document.getElementById("product-container");

    const li = document.createElement('li');
    li.innerText = `${productName} : ${quantity}`;
    productContainer.appendChild(li);
}

const getProductsFromLocalStorage = () => {
    let cart = {};
    const getProduct = localStorage.getItem('cart');

    if(getProduct) {
        cart = JSON.parse(getProduct);
    }
    return cart;
}

const saveProductToLocalStorage = (productName,quantity) => {
    const cart = getProductsFromLocalStorage();
    cart[productName] = quantity;
    localStorage.setItem('cart', JSON.stringify(cart));
}