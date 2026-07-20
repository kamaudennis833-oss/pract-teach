import { products } from "./product.js";

let elements = "";
let total = 0;
let cart = [];

products.forEach((product, index) => {
    elements += `
        <div>
            <h3>${product.name}</h3>
            <p>Price: $${product.price.toFixed(2)}</p>
            <p>Reviews: ${product.rating.count}</p>
            <p>Rating: ${product.rating.star} ⭐</p>
            <p>${product.description}</p>

           
        </div>
        <hr>
    `;
});

document.querySelector(".js-product").innerHTML = elements;

;
