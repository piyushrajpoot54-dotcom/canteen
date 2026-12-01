// Create an empty cart
let cart = [];

// Function to add food to cart
function addToCart(name, price) {

    // Check if food is already in cart
    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    // Update cart display
    displayCart();
}

// Function to remove food from cart
function removeFromCart(name) {

    cart = cart.filter(item => item.name !== name);

    displayCart();
}

// Function to clear entire cart
function clearCart() {

    cart = [];

    displayCart();
}

// Function to display cart items
function displayCart() {

    let cartItems = document.getElementById("cartItems");

    let totalElement = document.getElementById("total");

    let emptyCart = document.getElementById("emptyCart");

    cartItems.innerHTML = "";

    let total = 0;

    // Check if cart is empty
    if (cart.length === 0) {
        emptyCart.style.display = "block";
    } else {
        emptyCart.style.display = "none";
    }

    // Display every item
    cart.forEach(function(item) {

        let itemTotal = item.price * item.quantity;

        total = total + itemTotal;

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <p>₹${item.price} × ${item.quantity} = ₹${itemTotal}</p>
            </div>

            <button class="remove-btn"
                onclick="removeFromCart('${item.name}')">
                Remove
            </button>
        `;

        cartItems.appendChild(div);
    });

    // Update total bill
    totalElement.innerText = total;
}