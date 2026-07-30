const API_URL = "http://localhost:8081/api/products";


let allProducts = [];
let filteredProducts = [];

window.onload = () => {
    getAllProducts();
};

function getAllProducts() {

    fetch(API_URL)
        .then(res => res.json())
                         .then(products => {

    allProducts = products;
    filteredProducts = [...products];

    let data = "";

    products.forEach(product => {

                

                data += `
                <div class="col-md-4 col-lg-3 mb-4">

                    <div class="card h-100 shadow">

                        <img src="${product.imageUrl}"
                             class="card-img-top"
                             style="height:220px; object-fit:cover;">

                        <div class="card-body">

                            <h5>${product.productName}</h5>

                            <p>${product.description}</p>

                            <h4 class="text-primary">
                                ₹${product.price}
                            </h4>

                            <p class="text-success">
                                Stock : ${product.stockQuantity}


                            </p>

           

                        </div>

                        <div class="card-footer bg-white">

                            <button class="btn btn-primary w-100"
                                onclick="addToCart(${product.id})">
                                Add To Cart
                            </button>

                        </div>

                    </div>

                </div>
                `;

            });

            document.getElementById("productContainer").innerHTML = data;

        })
        .catch(error => {
            console.log(error);
            document.getElementById("productContainer").innerHTML =
                "<h3 class='text-center text-danger'>No Products Found</h3>";
        });

}

function addToCart(productId) {
    alert("Product ID : " + productId + " Added To Cart");
}

function displayProducts(products) {

    let data = "";

    products.forEach(product => {

        data += `
        <div class="col-md-4 col-lg-3 mb-4">

            <div class="card h-100 shadow">

                <img src="${product.imageUrl}"
                     class="card-img-top"
                     style="height:220px; object-fit:cover;">

                <div class="card-body">

                    <h5>${product.productName}</h5>

                    <p>${product.description}</p>

                    <h4 class="text-primary">
                        ₹${product.price}
                    </h4>

                    <p class="text-success">
                        Stock : ${product.stockQuantity}
                    </p>

                </div>

                <div class="card-footer bg-white">

                    <button class="btn btn-primary w-100"
                        onclick="addToCart(${product.id})">

                        Add To Cart

                    </button>

                </div>

            </div>

        </div>
        `;

    });

    document.getElementById("productContainer").innerHTML = data;

}

document.getElementById("searchInput").addEventListener("keyup", function () {

    const keyword = this.value.toLowerCase();

    let searchResult = allProducts.filter(product => {

        return product.productName.toLowerCase().includes(keyword);

    });

    let data = "";

    searchResult.forEach(product => {

        data += `
        <div class="col-md-4 col-lg-3 mb-4">

            <div class="card h-100 shadow">

                <img src="${product.imageUrl}"
                     class="card-img-top"
                     style="height:220px; object-fit:cover;">

                <div class="card-body">

                    <h5>${product.productName}</h5>

                    <p>${product.description}</p>

                    <h4 class="text-primary">
                        ₹${product.price}
                    </h4>

                    <p class="text-success">
                        Stock : ${product.stockQuantity}
                    </p>

                </div>

                <div class="card-footer bg-white">

                    <button class="btn btn-primary w-100"
                        onclick="addToCart(${product.id})">

                        Add To Cart

                    </button>

                </div>

            </div>

        </div>
        `;

    });

    document.getElementById("productContainer").innerHTML = data;

});

function loadCartCount() {

    fetch("http://localhost:8081/api/cart/1")
        .then(res => res.json())
        .then(cart => {

            document.getElementById("cartCount").innerText =
                cart.items.length;

        })
        .catch(() => {

            document.getElementById("cartCount").innerText = 0;

        });

}

function logout() {

    localStorage.clear();

    alert("Logout Successfully");

    window.location.href = "login.html";

}