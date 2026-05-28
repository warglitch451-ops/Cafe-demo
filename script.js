// Menu data
const menu = [
    { id: 1, name: "☕ Caramel Latte", price: 180, desc: "Smooth espresso with caramel and steamed milk", emoji: "☕" },
    { id: 2, name: "🍕 Margherita Pizza", price: 320, desc: "Fresh mozzarella, basil, tomato sauce", emoji: "🍕" },
    { id: 3, name: "🧇 Belgian Waffle", price: 210, desc: "Crispy waffle with maple syrup & berries", emoji: "🧇" },
    { id: 4, name: "🥗 Grilled Chicken Salad", price: 260, desc: "Grilled chicken, greens, honey mustard", emoji: "🥗" },
    { id: 5, name: "🍝 Alfredo Pasta", price: 290, desc: "Creamy parmesan sauce with herbs", emoji: "🍝" },
    { id: 6, name: "🧋 Iced Mocha", price: 190, desc: "Chocolate coffee blend, whipped cream", emoji: "🧋" }
];

let cart = [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('demoCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const saved = localStorage.getItem('demoCart');
    if (saved) {
        try {
            cart = JSON.parse(saved);
        } catch(e) { cart = []; }
    }
    renderCart();
}

// Add item to cart
function addToCart(itemId) {
    const item = menu.find(i => i.id === itemId);
    if (!item) return;
    const existing = cart.find(i => i.id === itemId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    saveCart();
    renderCart();

    // Visual feedback
    const btn = document.querySelector(`.add-btn[data-id='${itemId}']`);
    if (btn) {
        const originalText = btn.textContent;
        btn.textContent = "✓ Added!";
        setTimeout(() => { btn.textContent = originalText; }, 800);
    }
}

// Update item quantity
function updateQuantity(itemId, delta) {
    const index = cart.findIndex(i => i.id === itemId);
    if (index === -1) return;
    const newQty = cart[index].quantity + delta;
    if (newQty <= 0) {
        cart.splice(index, 1);
    } else {
        cart[index].quantity = newQty;
    }
    saveCart();
    renderCart();
}

// Clear whole cart
function clearCart() {
    cart = [];
    saveCart();
    renderCart();
}

// Render cart UI
function renderCart() {
    const cartContainer = document.getElementById('cartItems');
    const totalContainer = document.getElementById('cartTotal');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="empty-cart">✨ Your cart is empty. Add some delicious items!</div>';
        totalContainer.innerHTML = '';
        return;
    }

    let html = '';
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div><strong>${item.name}</strong> × ${item.quantity}</div>
                <div>
                    ₹${itemTotal}
                    <button style="margin-left: 8px; background:#eee; border:none; padding:4px 10px; border-radius:20px; cursor:pointer;" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <button style="background:#eee; border:none; padding:4px 10px; border-radius:20px; cursor:pointer;" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    });
    cartContainer.innerHTML = html;
    totalContainer.innerHTML = `Total: ₹${total}`;
}

// Checkout – payment simulation
function checkout() {
    if (cart.length === 0) {
        alert("🛒 Your cart is empty. Please add items to order.");
        return;
    }
    const total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const confirmPay = confirm(`Total amount: ₹${total}\n\nThis is a DEMO payment. Click OK to simulate successful order.\n(No real money will be deducted.)`);
    if (confirmPay) {
        alert(`✅ Order placed successfully!\n\nThank you for your order! 🎉\n\n(For real cafes, payment gateway like Razorpay will be integrated.)`);
        cart = [];
        saveCart();
        renderCart();
    } else {
        alert("Order cancelled. You can modify your cart.");
    }
}

// Render menu grid
function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;
    let menuHtml = '';
    menu.forEach(item => {
        menuHtml += `
            <div class="card">
                <div class="card-img">${item.emoji}</div>
                <div class="card-content">
                    <div class="item-name">${item.name}</div>
                    <div class="price">₹${item.price}</div>
                    <div class="desc">${item.desc}</div>
                    <button class="add-btn" data-id="${item.id}">Add to cart</button>
                </div>
            </div>
        `;
    });
    menuGrid.innerHTML = menuHtml;

    // Attach event listeners
    document.querySelectorAll('.add-btn').forEach(btn => {
        const id = parseInt(btn.getAttribute('data-id'));
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            addToCart(id);
        });
    });
}

// Set up global event listeners
document.getElementById('clearCartBtn')?.addEventListener('click', clearCart);
document.getElementById('checkoutBtn')?.addEventListener('click', checkout);

// Initialize
renderMenu();
loadCart();
