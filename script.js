
// SOLESTYLE - PRODUCT DATA

const products = [
    {
        id: 1,
        name: "Nike Air Max",
        brand: "Nike",
        price: 5999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 2,
        name: "Nike Revolution",
        brand: "Nike",
        price: 4499,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 3,
        name: "Adidas Samba",
        brand: "Adidas",
        price: 4999,
        image: "https://sneakerzh.ch/cdn/shop/files/Adidas_Samba_R_3d74e551-728b-4f1a-ba2d-4a45d9758f69.png?v=1749498480"
    },
    {
        id: 4,
        name: "Adidas Forum",
        brand: "Adidas",
        price: 5499,
        image: "https://res.cloudinary.com/dtc2q8arn/image/upload/v1721124224/Go%20Live%20images/BB5478/BB5478_1_FOOTWEAR_Photography_Side_Lateral_Center_View_grey_emxx3i.jpg"
    },
    {
        id: 5,
        name: "Puma Running Shoes",
        brand: "Puma",
        price: 3999,
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 6,
        name: "Puma Sport Sneakers",
        brand: "Puma",
        price: 4599,
        image: "https://images.puma.net/images/406070/07/sv01/fnd/BRA/w/2000/h/2000/"
    },
    {
        id: 7,
        name: "New Balance 574",
        brand: "New Balance",
        price: 6499,
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 8,
        name: "New Balance Classic",
        brand: "New Balance",
        price: 5999,
        image: "https://www.stuartslondon.com/cdn/shop/files/1737732948-89407400.jpg?v=1764376655&width=1024"
    },
    {
        id: 9,
        name: "Reebok Classic",
        brand: "Reebok",
        price: 4299,
        image: "https://www.reebok.com/collections/classic-leather-shoes/products/reebok-classic-leather-shoes-ftwr-white-blue-gum-107421?utm_source=chatgpt.com"
    },
    {
        id: 10,
        name: "Reebok Sports Shoes",
        brand: "Reebok",
        price: 4799,
        image: "https://intersport-de.imgdn.net/fsi/server?effects=Pad%28cc%2Cffffff%29%2CMatte%28FFFFFF%29&height=800&source=marktplatz%2Fproduktiv%2F142%2FGY0953%2FGY0953_000_BILD01_20211216.jpg&type=image&width=800"
    }
];

// CART STORAGE

function getCart() {
    return JSON.parse(localStorage.getItem("soleStyleCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("soleStyleCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    const bagCount = document.getElementById("bag-count");
    const cartCount = document.getElementById("cart-count");

    if (bagCount) bagCount.textContent = count;
    if (cartCount) cartCount.textContent = count;
}

// ADD TO CART

function addToCart(productId) {
    const cart = getCart();
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart(cart);
    alert(product.name + " added to your cart!");
}

// DISPLAY PRODUCTS

function displayProducts(productArray, containerId) {
    const container = document.getElementById(containerId);

    if (!container) return;

    if (productArray.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    container.innerHTML = productArray.map(product => `
        <div class="product-card">
            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.src='https://placehold.co/600x450/f2f2f2/333?text=SoleStyle+Sneaker'">

            <h3>${product.name}</h3>
            <p>${product.brand}</p>
            <p>₹${product.price.toLocaleString("en-IN")}</p>

            <button onclick="addToCart(${product.id})">
                ADD TO BAG
            </button>
        </div>
    `).join("");
}

// BRAND PAGE

function displayBrandProducts() {
    const title = document.getElementById("brand-title");

    if (!title) return;

    const params = new URLSearchParams(window.location.search);
    const brandName = params.get("brand");

    if (brandName) {
        title.textContent = brandName + " Collection";
        const filteredProducts = products.filter(product =>
            product.brand.toLowerCase() === brandName.toLowerCase()
        );

        displayProducts(filteredProducts, "product-list");
    } else {
        title.textContent = "All Sneakers";
        displayProducts(products, "product-list");
    }
}

// CART PAGE

function displayCart() {
    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");
    const summaryElement = document.getElementById("cart-summary");

    if (!cartContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your bag is empty.</h2>
                <p>Find your perfect pair and add it to your bag.</p>
                <a href="index.html" class="btn btn-dark">CONTINUE SHOPPING</a>
            </div>
        `;

        if (totalElement) totalElement.textContent = "₹0";
        if (summaryElement) summaryElement.innerHTML = "";
        return;
    }

    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}"
                onerror="this.src='https://placehold.co/150x150/f2f2f2/333?text=Shoe'">

            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>${item.brand}</p>
                <p>₹${item.price.toLocaleString("en-IN")}</p>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <button class="remove-button"
                    onclick="removeFromCart(${item.id})">
                    REMOVE
                </button>
            </div>
        </div>
    `).join("");

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    if (totalElement) {
        totalElement.textContent = "₹" + total.toLocaleString("en-IN");
    }

    if (summaryElement) {
        summaryElement.innerHTML = `
            <h3>Order Summary</h3>
            <p>Subtotal: ₹${total.toLocaleString("en-IN")}</p>
            <p>Shipping: FREE</p>
            <h3>Total: ₹${total.toLocaleString("en-IN")}</h3>
            <a href="checkout.html" class="btn btn-dark">PROCEED TO CHECKOUT</a>
        `;
    }
}

// CHANGE QUANTITY

function changeQuantity(productId, change) {
    let cart = getCart();

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== productId);
    }

    saveCart(cart);
    displayCart();
}

// REMOVE PRODUCT

function removeFromCart(productId) {
    let cart = getCart();

    cart = cart.filter(item => item.id !== productId);

    saveCart(cart);
    displayCart();
}

// CHECKOUT PAGE

function displayCheckout() {
    const checkoutItems = document.getElementById("checkout-items");
    const checkoutTotal = document.getElementById("checkout-total");

    if (!checkoutItems) return;

    const cart = getCart();

    if (cart.length === 0) {
        checkoutItems.innerHTML = `
            <p>Your cart is empty. 
            <a href="index.html">Continue shopping</a></p>
        `;

        if (checkoutTotal) checkoutTotal.textContent = "₹0";
        return;
    }

    checkoutItems.innerHTML = cart.map(item => `
        <p>
            ${item.name} × ${item.quantity}
            — ₹${(item.price * item.quantity).toLocaleString("en-IN")}
        </p>
    `).join("");

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    if (checkoutTotal) {
        checkoutTotal.textContent = "₹" + total.toLocaleString("en-IN");
    }
}

// PLACE DEMO ORDER

function placeOrder(event) {
    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const form = document.getElementById("checkout-form");

    if (!form || !form.checkValidity()) {
        if (form) form.reportValidity();
        return;
    }

    const orderMessage = document.getElementById("order-message");

    if (orderMessage) {
        orderMessage.textContent =
            "Thank you! Your demo order has been placed successfully.";
    } else {
        alert("Thank you! Your demo order has been placed successfully.");
    }

    saveCart([]);
    form.reset();

    displayCheckout();
}

// INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();

    displayProducts(products.slice(0, 4), "featured-products");
    displayBrandProducts();
    displayCart();
    displayCheckout();

    const checkoutForm = document.getElementById("checkout-form");

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", placeOrder);
    }
});
