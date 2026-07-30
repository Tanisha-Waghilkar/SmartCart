const API = "http://localhost:8081/api/products";

fetch(API)
    .then(res => res.json())
    .then(products => {

        let html = "";

        products.slice(0, 8).forEach(product => {

            html += `
            <div class="col-lg-3 col-md-6 mb-4">

                <div class="card h-100">

                    <img src="${product.imageUrl}"
                         class="card-img-top"
                         style="height:220px;object-fit:cover;">

                    <div class="card-body text-center">

                        <h5>${product.productName}</h5>

                        <p class="text-muted">

                            ${product.description}

                        </p>

                        <h4 class="text-primary">

                            ₹${product.price}

                        </h4>

                        <a href="products.html"
                           class="btn btn-primary w-100">

                           View Product

                        </a>

                    </div>

                </div>

            </div>
            `;

        });

        document.getElementById("featuredProducts").innerHTML = html;

    });