const USER_ID = 1;

fetch(`http://localhost:8081/api/cart/${USER_ID}`)
    .then(res => res.json())
    .then(cart => {

        document.getElementById("items").innerText =
            cart.items.length;

        document.getElementById("subtotal").innerText =
            "₹" + cart.totalAmount;

        document.getElementById("total").innerText =
            "₹" + cart.totalAmount;

    });

function placeOrder() {

    const name =
        document.getElementById("fullName").value;

    if (name === "") {

        alert("Enter Full Name");

        return;

    }

    alert("🎉 Order Placed Successfully!");

    window.location.href =
        "order-success.html";

}