import { products } from "./product.js";

let elements = "";
let cart = [];
let total = 0;

products.forEach((product, index) => {
    elements += `
    <div>
        <h2>${product.name}</h2>
        <p>Price: $${product.price.toFixed(2)}</p>
        <p>Reviews: ${product.rating.count}</p>
        <p>Rating: ${product.rating.star}</p>
        <p>${product.description}</p>

        <button onclick="addtocart(${index})">
            Add to cart
        </button>
    </div>`;
});

document.querySelector(".js-product").innerHTML = elements;


function addtocart(index) {

    let product = products[index];

    cart.push(product);

    display();
}


function display() {

    let carthtml = "";
    total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        carthtml += `
        <div>
            <h3>${product.name}</h3>
            <p>Price: $${product.price.toFixed(2)}</p>
            <p>Reviews: ${product.rating.count}</p>
            <p>Rating: ${product.rating.star}</p>
            <p>${product.description}</p>

            <button onclick="removeCart(${index})">
                Remove
            </button>
        </div>`;
    });


    carthtml += `
        <hr>
        <h2>Total: $${total.toFixed(2)}</h2>

        <button onclick="pay()">
            Pay Now
        </button>
    `;


    document.querySelector(".carts").innerHTML = carthtml;

    document.querySelector("#total").innerHTML =
        `Total Items: ${cart.length}`;
}


function removeCart(index){

    cart.splice(index,1);

    display();
}


function pay(){

    if(total === 0){
        alert("Your cart is empty");
        return;
    }

    alert(`Proceeding to payment. Amount: $${total.toFixed(2)}`);

}


window.addtocart = addtocart;
window.removeCart = removeCart;
window.pay = pay;



function openCart(){

    document.getElementById("cartPopup").style.display = "block";

}


function closeCart(){

    document.getElementById("cartPopup").style.display = "none";

}


window.openCart = openCart;
window.closeCart = closeCart;