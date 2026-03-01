// Product Data
const products = [
    {
        id: 1,
        name: "Strawberry Fresh Tea",
        description: "Fresh strawberries blended with premium green tea",
        price: 5.99,
        emoji: "🍓"
    },
    {
        id: 2,
        name: "Mango Passion Tea",
        description: "Tropical mango and passion fruit with black tea",
        price: 6.49,
        emoji: "🥭"
    },
    {
        id: 3,
        name: "Peach Oolong Tea",
        description: "Sweet peaches infused with oolong tea",
        price: 5.99,
        emoji: "🍑"
    },
    {
        id: 4,
        name: "Lemon Mint Tea",
        description: "Refreshing lemon and mint with green tea",
        price: 4.99,
        emoji: "🍋"
    },
    {
        id: 5,
        name: "Watermelon Cooler",
        description: "Juicy watermelon with hibiscus tea",
        price: 5.49,
        emoji: "🍉"
    },
    {
        id: 6,
        name: "Blueberry Bliss",
        description: "Fresh blueberries with white tea",
        price: 6.49,
        emoji: "🫐"
    },
    {
        id: 7,
        name: "Orange Ginger Tea",
        description: "Zesty orange with a hint of ginger",
        price: 5.49,
        emoji: "🍊"
    },
    {
        id: 8,
        name: "Pineapple Paradise",
        description: "Sweet pineapple with jasmine tea",
        price: 5.99,
        emoji: "🍍"
    }
];

// Shopping Cart
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadCartFromStorage();
    updateCartUI();
});

// Load Products
function loadProducts() {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    
    // Show cart briefly
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.emoji} ${item.name}</h4>
                    <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="decreaseQuantity(${item.id})">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="increaseQuantity(${item.id})">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
                </div>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Cart Actions
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        saveCartToStorage();
        updateCartUI();
    }
}

function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        saveCartToStorage();
        updateCartUI();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

// Toggle Cart
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Show Checkout
function showCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');

    // Populate order summary
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.emoji} ${item.name} × ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotal.textContent = total.toFixed(2);

    checkoutModal.classList.add('active');
    toggleCart(); // Close cart sidebar
}

// Close Checkout
function closeCheckout() {
    const checkoutModal = document.getElementById('checkout-modal');
    checkoutModal.classList.remove('active');
}

// Submit Order
function submitOrder(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const orderData = {
        customer: {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            notes: formData.get('notes')
        },
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        orderDate: new Date().toISOString()
    };

    // Here you would normally send this to your backend
    // For now, we'll log it and show in console
    console.log('Order submitted:', orderData);

    // Format order for email/chat
    const orderText = formatOrderForEmail(orderData);
    console.log('Formatted order:\n', orderText);

    // Show success message
    alert(`Thank you for your order, ${orderData.customer.name}!\n\nYour order has been received and will be processed shortly.\n\nOrder total: $${orderData.total.toFixed(2)}\n\nYou will receive a confirmation email at ${orderData.customer.email}`);

    // Clear cart and close modal
    cart = [];
    saveCartToStorage();
    updateCartUI();
    closeCheckout();

    // Reset form
    event.target.reset();
}

// Format Order for Email/Chat
function formatOrderForEmail(orderData) {
    let text = `🍵 NEW UPTEA ORDER\n\n`;
    text += `📋 ORDER DETAILS\n`;
    text += `Date: ${new Date(orderData.orderDate).toLocaleString()}\n\n`;
    
    text += `👤 CUSTOMER INFO\n`;
    text += `Name: ${orderData.customer.name}\n`;
    text += `Email: ${orderData.customer.email}\n`;
    text += `Phone: ${orderData.customer.phone}\n`;
    text += `Address: ${orderData.customer.address}\n`;
    if (orderData.customer.notes) {
        text += `Notes: ${orderData.customer.notes}\n`;
    }
    
    text += `\n🛒 ORDER ITEMS\n`;
    orderData.items.forEach(item => {
        text += `${item.emoji} ${item.name} × ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    text += `\n💰 TOTAL: $${orderData.total.toFixed(2)}\n`;
    
    return text;
}

// Local Storage Functions
function saveCartToStorage() {
    localStorage.setItem('uptea_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('uptea_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
