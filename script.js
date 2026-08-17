// ===============================
// PRODUCTS
// ===============================

const products = [

    {
        id: 1,
        name: "Classic T-Shirt",
        price: 399,
        category: "shirt",
        image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 2,
        name: "Denim Jeans",
        price: 899,
        category: "pants",
        image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 3,
        name: "Casual Dress",
        price: 749,
        category: "dress",
        image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 4,
        name: "Fashion Jacket",
        price: 1299,
        category: "jacket",
        image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 5,
        name: "White Shirt",
        price: 449,
        category: "shirt",
        image:
        "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 6,
        name: "Black Pants",
        price: 799,
        category: "pants",

        /* FIXED BLACK PANTS IMAGE */
        image:
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80"
    }

];


let cart = [];
let favorites = [];
let total = 0;


// ===============================
// DISPLAY PRODUCTS
// ===============================

function displayProducts() {

    const container =
        document.getElementById("product-container");

    const search =
        document
        .getElementById("search")
        .value
        .toLowerCase();

    const category =
        document
        .getElementById("category")
        .value;

    container.innerHTML = "";


    const filtered =
        products.filter(product => {

            const matchesSearch =
                product.name
                .toLowerCase()
                .includes(search);

            const matchesCategory =
                category === "all" ||
                product.category === category;

            return matchesSearch && matchesCategory;

        });


    if (filtered.length === 0) {

        container.innerHTML =
            "<p>No products found.</p>";

        return;
    }


    filtered.forEach(product => {

        const favorite =
            favorites.includes(product.id);


        container.innerHTML += `

            <div class="product">

                <img
                    src="${product.image}"
                    alt="${product.name}">

                <h3>
                    ${product.name}
                </h3>

                <p class="price">
                    ₱${product.price.toLocaleString()}
                </p>

                <button
                    class="favorite"
                    onclick="toggleFavorite(${product.id})">

                    ${favorite ? "❤️" : "♡"}

                </button>

                <button
                    onclick="addToCart(${product.id})">

                    Add to Cart

                </button>

                <button
                    class="buy-btn"
                    onclick="buyNow(${product.id})">

                    Buy Now

                </button>

            </div>

        `;

    });

}


// ===============================
// ADD TO CART
// ===============================

function addToCart(id) {

    const product =
        products.find(
            item => item.id === id
        );


    cart.push(product);

    updateCart();


    alert(
        product.name +
        " was added to your cart!"
    );

}


// ===============================
// UPDATE CART
// ===============================

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const totalDisplay =
        document.getElementById("total");


    cartCount.textContent =
        cart.length;


    total =
        cart.reduce(
            (sum, product) =>
            sum + product.price,
            0
        );


    totalDisplay.textContent =
        total.toLocaleString();


    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        return;
    }


    cartItems.innerHTML = "";


    cart.forEach(
        (product, index) => {

            cartItems.innerHTML += `

                <div class="cart-item">

                    <span>
                        ${product.name}
                        <br>
                        ₱${product.price.toLocaleString()}
                    </span>

                    <button
                        onclick="removeFromCart(${index})">

                        Remove

                    </button>

                </div>

            `;

        }
    );

}


// ===============================
// REMOVE FROM CART
// ===============================

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


// ===============================
// CLEAR CART
// ===============================

function clearCart() {

    if (cart.length === 0) {

        alert(
            "Your cart is already empty."
        );

        return;
    }


    if (
        confirm(
            "Are you sure you want to clear your cart?"
        )
    ) {

        cart = [];

        updateCart();

    }

}


// ===============================
// CHECKOUT
// ===============================

function checkout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty!"
        );

        return;
    }


    alert(

        "Order successful! 🎉\n\n" +

        "Total: ₱" +

        total.toLocaleString() +

        "\n\nThank you for shopping at StyleHub!"

    );


    cart = [];

    updateCart();

    closeCart();

}


// ===============================
// BUY NOW
// ===============================

function buyNow(id) {

    const product =
        products.find(
            item => item.id === id
        );


    const confirmBuy =
        confirm(

            "Buy " +
            product.name +

            " for ₱" +

            product.price.toLocaleString() +

            "?"

        );


    if (confirmBuy) {

        alert(

            "Order placed successfully! 🎉\n\n" +

            "Product: " +
            product.name +

            "\nPrice: ₱" +
            product.price.toLocaleString()

        );

    }

}


// ===============================
// FAVORITES
// ===============================

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites =
            favorites.filter(
                item => item !== id
            );

    } else {

        favorites.push(id);

        alert(
            "Added to favorites ❤️"
        );

    }


    displayProducts();

}


// ===============================
// OPEN CART
// ===============================

function openCart() {

    document.getElementById(
        "cart-modal"
    ).style.display = "flex";

}


// ===============================
// CLOSE CART
// ===============================

function closeCart() {

    document.getElementById(
        "cart-modal"
    ).style.display = "none";

}


// ===============================
// OPEN ACCOUNT
// ===============================

function openAccount() {

    document.getElementById(
        "account-modal"
    ).style.display = "flex";


    displayAccount();

}


// ===============================
// CLOSE ACCOUNT
// ===============================

function closeAccount() {

    document.getElementById(
        "account-modal"
    ).style.display = "none";

}


// ===============================
// SAVE ACCOUNT
// ===============================

function saveAccount() {

    const name =
        document
        .getElementById("account-name")
        .value
        .trim();


    const email =
        document
        .getElementById("account-email")
        .value
        .trim();


    if (
        name === "" ||
        email === ""
    ) {

        alert(
            "Please enter your name and email."
        );

        return;
    }


    localStorage.setItem(
        "stylehubName",
        name
    );


    localStorage.setItem(
        "stylehubEmail",
        email
    );


    displayAccount();


    alert(
        "Account saved successfully! 🎉"
    );

}


// ===============================
// DISPLAY ACCOUNT
// ===============================

function displayAccount() {

    const name =
        localStorage.getItem(
            "stylehubName"
        );


    const email =
        localStorage.getItem(
            "stylehubEmail"
        );


    const accountInfo =
        document.getElementById(
            "account-info"
        );


    if (name && email) {

        accountInfo.innerHTML = `

            <h3>
                Welcome, ${name}! 👋
            </h3>

            <p>
                ${email}
            </p>

            <br>

            <button
                onclick="logout()"
                class="secondary-btn">

                Logout

            </button>

        `;

    }

}


// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem(
        "stylehubName"
    );


    localStorage.removeItem(
        "stylehubEmail"
    );


    document.getElementById(
        "account-info"
    ).innerHTML = `

        <p>
            Create your StyleHub account.
        </p>

        <input
            type="text"
            id="account-name"
            placeholder="Enter your name">

        <input
            type="email"
            id="account-email"
            placeholder="Enter your email">

        <button
            onclick="saveAccount()"
            class="account-btn">

            Save Account

        </button>

    `;


    alert(
        "You have been logged out."
    );

}


// ===============================
// CLOSE POPUP OUTSIDE
// ===============================

window.onclick = function(event) {

    const cartModal =
        document.getElementById(
            "cart-modal"
        );


    const accountModal =
        document.getElementById(
            "account-modal"
        );


    if (event.target === cartModal) {
        closeCart();
    }


    if (event.target === accountModal) {
        closeAccount();
    }

};


// ===============================
// START WEBSITE
// ===============================

displayProducts();
displayAccount();
updateCart();