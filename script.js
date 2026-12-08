
// ========================================
// SOLESTYLE - SHOE ECOMMERCE WEBSITE
// ========================================


// 1. SHOE PRODUCTS

const products = [

   


    {
        id: 1,
        brand: "Nike",
        name: "Nike Air Max",
        price: 5999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },

    {
        id: 2,
        brand: "Nike",
        name: "Nike Air Jordan",
        price: 7499,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600"
    },

   {
    id: 3,
    brand: "Adidas",
    name: "Adidas Samba",
    price: 6999,
    image: "images/addidas-classic.webp"
},

{
    id: 4,
    brand: "Adidas",
    name: "Adidas Forum Low",
    price: 4999,
    image: "images/adidas-sport.webp"
},

    {
        id: 5,
        brand: "Puma",
        name: "Puma RS-X",
        price: 4599,
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600"
    },

    {
        id: 6,
        brand: "Puma",
        name: "Puma Running Shoes",
        price: 3999,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    },

    {
        id: 7,
        brand: "New Balance",
        name: "New Balance 574",
        price: 6499,
        image: "images/reebok-classic.webp"
    },

    {
        id: 8,
        brand: "New Balance",
        name: "New Balance 550",
        price: 7299,
        image: "images/reebok-sports.webp"
    },

    {
        id: 9,
        brand: "Reebok",
        name: "Reebok Classic",
        price: 4299,
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600"
    },

    {
        id: 10,
        brand: "Reebok",
        name: "Reebok Sports Shoes",
        price: 3799,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    }




];


// 2. GET CART FROM LOCAL STORAGE

function getCart() {

    return JSON.parse(
        localStorage.getItem("soleStyleCart")
    ) || [];

}


// 3. SAVE CART

function saveCart(cart) {

    localStorage.setItem(
        "soleStyleCart",
        JSON.stringify(cart)
    );

    updateBagCount();

}


// 4. UPDATE BAG COUNT

function updateBagCount() {

    const bagCount = document.getElementById("bag-count");

    if (!bagCount) return;

    const cart = getCart();

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    bagCount.textContent = totalItems;

}


// 5. OPEN SELECTED BRAND

function openBrand(brand) {

    window.location.href =
        "brand.html?brand=" + encodeURIComponent(brand);

}


// 6. DISPLAY PRODUCTS

function displayProducts() {

    const productList =
        document.getElementById("product-list");

    if (!productList) return;

    const params =
        new URLSearchParams(window.location.search);

    const selectedBrand = params.get("brand");

    const brandTitle =
        document.getElementById("brand-title");

    const shoes = selectedBrand
        ? products.filter(product =>
            product.brand === selectedBrand
          )
        : products;

    if (brandTitle) {

        brandTitle.textContent = selectedBrand
            ? selectedBrand.toUpperCase() + " COLLECTION"
            : "ALL SHOES";

    }

    if (shoes.length === 0) {

        productList.innerHTML = `
            <div class="empty-message">
                <h2>Brand not found</h2>
                <a href="index.html">Go Home</a>
            </div>
        `;

        return;

    }

    productList.innerHTML = shoes.map(product => `

        <div class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.brand}</p>

                <p class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button
                    class="btn"
                    onclick="addToCart(${product.id})"
                >
                    ADD TO BAG
                </button>

            </div>

        </div>

    `).join("");

}


// 7. ADD PRODUCTS TO CART

function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    const cart = getCart();

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart(cart);

    alert(product.name + " added to your bag!");

}


// 8. DISPLAY CART ITEMS

function displayCart() {

    const cartItems =
        document.getElementById("cart-items");

    if (!cartItems) return;

    const cart = getCart();

    const cartSummary =
        document.getElementById("cart-summary");

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-message">

                <h2>Your bag is empty!</h2>

                <p>Discover your favourite shoes.</p>

                <br>

                <a href="index.html" class="btn">
                    START SHOPPING
                </a>

            </div>
        `;

        if (cartSummary) {
            cartSummary.style.display = "none";
        }

        return;

    }

    if (cartSummary) {
        cartSummary.style.display = "block";
    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>${item.brand}</p>

                <p>
                    ₹${item.price.toLocaleString("en-IN")}
                </p>

                <div class="quantity-controls">

                    <button
                        onclick="changeQuantity(${item.id}, -1)"
                    >
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        onclick="changeQuantity(${item.id}, 1)"
                    >
                        +
                    </button>

                </div>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${item.id})"
                >
                    REMOVE
                </button>

            </div>

        </div>

    `).join("");

    updateCartTotal();

}


// 9. CHANGE PRODUCT QUANTITY

function changeQuantity(productId, change) {

    const cart = getCart();

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += change;

    const updatedCart = cart.filter(
        product => product.quantity > 0
    );

    saveCart(updatedCart);

    displayCart();

}


// 10. REMOVE PRODUCTS

function removeFromCart(productId) {

    const cart = getCart();

    const updatedCart = cart.filter(
        item => item.id !== productId
    );

    saveCart(updatedCart);

    displayCart();

}


// 11. CALCULATE TOTAL AMOUNT

function calculateTotal(cart) {

    return cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

}


// 12. UPDATE CART TOTAL

function updateCartTotal() {

    const totalElement =
        document.getElementById("cart-total");

    if (!totalElement) return;

    const total = calculateTotal(getCart());

    totalElement.textContent =
        "₹" + total.toLocaleString("en-IN");

}


// 13. DISPLAY CHECKOUT SUMMARY

function displayCheckout() {

    const checkoutItems =
        document.getElementById("checkout-items");

    if (!checkoutItems) return;

    const cart = getCart();

    const totalElement =
        document.getElementById("checkout-total");

    const form =
        document.getElementById("checkout-form");

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p>Your bag is empty.</p>
            <a href="index.html">Continue Shopping</a>
        `;

        if (totalElement) {
            totalElement.textContent = "₹0";
        }

        if (form) {
            form.style.display = "none";
        }

        return;

    }

    if (form) {
        form.style.display = "block";
    }

    checkoutItems.innerHTML = cart.map(item => `

        <div class="checkout-product">

            <span>
                ${item.name} × ${item.quantity}
            </span>

            <strong>
                ₹${(
                    item.price * item.quantity
                ).toLocaleString("en-IN")}
            </strong>

        </div>

    `).join("");

    if (totalElement) {

        totalElement.textContent =
            "₹" + calculateTotal(cart).toLocaleString("en-IN");

    }

}


// 14. PLACE ORDER

function placeOrder(event) {

    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");

        return;

    }

    const customerName =
        document.getElementById("customer-name").value;

    const customerEmail =
        document.getElementById("customer-email").value;

    const customerPhone =
        document.getElementById("customer-phone").value;

    const customerAddress =
        document.getElementById("customer-address").value;

    const paymentMethod =
        document.getElementById("payment-method").value;

    const total = calculateTotal(cart);

    const orderMessage =
        document.getElementById("order-message");

    const orderNumber =
        "SS" + Date.now().toString().slice(-8);

    orderMessage.innerHTML = `

        <div class="empty-message">

            <h2>ORDER PLACED SUCCESSFULLY!</h2>

            <p>Thank you, ${customerName}!</p>

            <p>Order Number: ${orderNumber}</p>

            <p>Email: ${customerEmail}</p>

            <p>Phone: ${customerPhone}</p>

            <p>Address: ${customerAddress}</p>

            <p>Payment: ${paymentMethod}</p>

            <h2>
                Total: ₹${total.toLocaleString("en-IN")}
            </h2>

            <br>

            <a href="index.html" class="btn">
                CONTINUE SHOPPING
            </a>

        </div>

    `;

    saveCart([]);

    document.getElementById("checkout-form").style.display = "none";

    document.querySelector(".checkout-summary").style.display = "none";

}


// 15. INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", function() {

    updateBagCount();

    displayProducts();

    displayCart();

    displayCheckout();

    const checkoutForm =
        document.getElementById("checkout-form");

    if (checkoutForm) {

        checkoutForm.addEventListener(
            "submit",
            placeOrder
        );

    }

});
