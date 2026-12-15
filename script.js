// Fashion Hub Shopping Cart

let cart = JSON.parse(localStorage.getItem("fashionCart")) || [];

// Add products to cart
document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", function() {

        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        let existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        saveCart();

        alert(name + " added to cart!");

    });

});


// Save cart to local storage
function saveCart() {

    localStorage.setItem("fashionCart", JSON.stringify(cart));

    displayCart();

}


// Display cart products
function displayCart() {

    let cartItems = document.getElementById("cart-items");

    let cartCount = document.getElementById("cart-count");

    let cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>KSh ${item.price.toLocaleString()}</p>

                <div class="cart-controls">

                    <button onclick="changeQuantity(${index}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">+</button>

                    <button class="remove-btn" onclick="removeProduct(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your shopping cart is empty.</p>";

    }

    cartCount.textContent = count;

    cartTotal.textContent = total.toLocaleString();

}


// Change product quantity
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart();

}


// Remove product
function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();

}


// Initial display
displayCart();


// OPEN CHECKOUT PAGE

document.getElementById("checkout-btn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });

    displayCheckout();
});


// DISPLAY ORDER SUMMARY

function displayCheckout() {

    const checkoutItems = document.getElementById("checkout-items");
    const checkoutTotal = document.getElementById("checkout-total");

    checkoutItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>KSh ${subtotal.toLocaleString()}</span>
            </div>
        `;

    });

    checkoutTotal.textContent = total.toLocaleString();

}


// PLACE ORDER

document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const customerName = document.getElementById("customer-name").value;
    const paymentMethod = document.getElementById("payment-method").value;

    alert(
        "Thank you, " + customerName +
        "! Your order has been placed successfully.\n" +
        "Payment Method: " + paymentMethod
    );

    cart = [];

    saveCart();

    displayCheckout();

    this.reset();

});
// Fashion Hub Product Search and Filtering

const searchInput = document.getElementById("search-input");

const filterButtons = document.querySelectorAll(".filter-btn");

const products = document.querySelectorAll(".product-card");

let currentCategory = "all";


// Filter Products Function

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    products.forEach(product => {

        const productName = product.querySelector("h3").textContent.toLowerCase();

        const productCategory = product.dataset.category;

        const matchesSearch = productName.includes(searchValue);

        const matchesCategory =
            currentCategory === "all" ||
            productCategory === currentCategory;

        if (matchesSearch && matchesCategory) {

            product.classList.remove("hidden");

        } else {

            product.classList.add("hidden");

        }

    });

}


// Search Products

searchInput.addEventListener("input", filterProducts);


// Category Filtering

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentCategory = this.dataset.filter;

        // Remove active class from all buttons

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        // Add active class to selected button

        this.classList.add("active");

        filterProducts();

    });

});
// Fashion Hub Contact Form

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contact-name").value;

    const status = document.getElementById("contact-status");

    status.textContent = "Thank you, " + name +
        "! Your message has been received.";

    status.style.color = "green";

    contactForm.reset();

});
// BACK TO TOP BUTTON

const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }

});

backToTopButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});