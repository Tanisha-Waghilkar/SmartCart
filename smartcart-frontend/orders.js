const userId = 1;

fetch(`http://localhost:8081/api/orders/${userId}`)
    .then(response => response.json())
    .then(data => {

        const container = document.getElementById("ordersContainer");

        // जर एकच object आला तर array बनव
        const orders = Array.isArray(data) ? data : [data];

        if (orders.length === 0) {
            container.innerHTML = `
                <div class="alert alert-info">
                    No Orders Found
                </div>
            `;
            return;
        }

        let html = "";

        orders.forEach(order => {

            html += `
                <div class="card shadow mb-3">

                    <div class="card-body">

                        <h5>Order #${order.orderId}</h5>

                        <p><strong>Order Date:</strong> ${order.orderDate}</p>

                        <p><strong>Status:</strong> ${order.status}</p>

                        <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>

                    </div>

                </div>
            `;

        });

        container.innerHTML = html;

    })
    .catch(error => {

        console.error(error);

        document.getElementById("ordersContainer").innerHTML = `
            <div class="alert alert-danger">
                Failed to load orders.
            </div>
        `;

    });