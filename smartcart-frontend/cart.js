const USER_ID = 1;
const CART_API = `http://localhost:8081/api/cart/${USER_ID}`;

window.onload = function () {
    loadCart();

    const checkoutBtn = document.getElementById("checkoutBtn");

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", function () {
            window.location.href = "checkout.html";
        });
    }
};

function loadCart() {

    fetch(CART_API)
        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to load cart");
            }

            return response.json();

        })
        .then(cart => {

            let html = "";

            if (!cart.items || cart.items.length === 0) {

                document.getElementById("cartItems").innerHTML = `
                    <div class="alert alert-warning text-center">
                        <h4>Your Cart is Empty</h4>
                    </div>
                `;

                document.getElementById("totalItems").innerText = 0;
                document.getElementById("totalPrice").innerText = 0;

                return;
            }

            cart.items.forEach(item => {

                html += `
                <div class="card mb-3 shadow">

                    <div class="card-body">

                        <div class="row align-items-center">

                            <div class="col-md-3 text-center">

                                <img src="${item.imageUrl ? item.imageUrl : 'https://via.placeholder.com/150'}"
                                     class="product-img img-fluid">

                            </div>

                            <div class="col-md-4">

                                <h5>${item.productName}</h5>

                                <p><strong>Quantity :</strong> ${item.quantity}</p>

                                <p><strong>Price :</strong> ₹${item.price}</p>

                            </div>

                            <div class="col-md-3">

                                <h5 class="text-success">

                                    ₹${item.totalPrice}

                                </h5>

                            </div>

                            <div class="col-md-2">

                                <button class="btn btn-danger"
                                        onclick="removeItem(${item.cartItemId})">

                                    Remove

                                </button>

                            </div>

                        </div>

                    </div>

                </div>
                `;
            });

            document.getElementById("cartItems").innerHTML = html;

            document.getElementById("totalItems").innerText = cart.items.length;

            document.getElementById("totalPrice").innerText = cart.totalAmount;

        })
        .catch(error => {

            console.error(error);

            document.getElementById("cartItems").innerHTML = `
                <div class="alert alert-danger text-center">
                    Unable to load cart.
                </div>
            `;

        });

}

function removeItem(cartItemId) {

    fetch(`http://localhost:8081/api/cart/remove/${cartItemId}`, {

        method: "DELETE"

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Remove failed");
        }

        alert("Product removed successfully");

        loadCart();

    })

    .catch(error => {

        console.error(error);

        alert("Failed to remove product");

    });

}