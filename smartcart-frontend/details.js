const API = "http://localhost:8081/api/products";

// URL मधून productId घ्या
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// Product Details Load
fetch(`${API}/${productId}`)
    .then(response => {

        if (!response.ok) {
            throw new Error("Product not found");
        }

        return response.json();
    })
    .then(product => {

        document.getElementById("productName").innerText =
            product.productName;

        document.getElementById("productPrice").innerText =
            "₹" + product.price;

        document.getElementById("productDescription").innerText =
            product.description;

        document.getElementById("productImage").src =
            product.imageUrl;

    })
    .catch(error => {

        console.error(error);

        alert("Unable to load product.");

    });

// Add To Cart

document.querySelector(".btn-cart")
    .addEventListener("click", function () {

        const quantity =
            parseInt(document.getElementById("quantity").value);

        fetch("http://localhost:8081/api/cart/add", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                userId: 1,
                productId: productId,
                quantity: quantity

            })

        })

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed");
            }

            return response.json();

        })

        .then(() => {

            alert("Product Added To Cart");

        })

        .catch(error => {

            console.error(error);

            alert("Unable To Add Product");

        });

    });

// Buy Now

document.querySelector(".btn-buy")
.addEventListener("click",function(){

    window.location.href="checkout.html";

});