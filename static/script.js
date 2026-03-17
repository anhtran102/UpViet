// Product Data
const products = [
    {
        id: 1,
        name: "Trà Dâu Tây Tươi",
        description: "Dâu tây tươi nguyên trái kết hợp trà xanh thượng hạng, ủ thủ công",
        price: 45000,
        emoji: "🍓"
    },
    {
        id: 2,
        name: "Trà Xoài Chanh Dây",
        description: "Xoài chín mọng hoà quyện cùng chanh dây và trà đen đậm vị",
        price: 49000,
        emoji: "🥭"
    },
    {
        id: 3,
        name: "Trà Đào Ô Long",
        description: "Đào tươi ngọt thanh ủ cùng trà ô long thơm nồng",
        price: 45000,
        emoji: "🍑"
    },
    {
        id: 4,
        name: "Trà Chanh Bạc Hà",
        description: "Chanh vàng tươi mát kết hợp bạc hà và trà xanh thanh khiết",
        price: 39000,
        emoji: "🍋"
    },
    {
        id: 5,
        name: "Trà Dưa Hấu Mát Lạnh",
        description: "Dưa hấu tươi mọng nước hoà quyện trà hoa atiso đỏ",
        price: 42000,
        emoji: "🍉"
    },
    {
        id: 6,
        name: "Trà Việt Quất Tươi",
        description: "Việt quất tươi nguyên chất kết hợp trà trắng thanh nhã",
        price: 49000,
        emoji: "🫐"
    },
    {
        id: 7,
        name: "Trà Cam Gừng",
        description: "Cam tươi thơm ngát với gừng ấm nồng, tốt cho sức khoẻ",
        price: 42000,
        emoji: "🍊"
    },
    {
        id: 8,
        name: "Trà Dứa Nhài",
        description: "Dứa ngọt tự nhiên hoà quyện trà nhài thơm ngát",
        price: 45000,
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
            <div class="product-price">${formatPrice(product.price)}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Thêm Vào Giỏ</button>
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
        cartItems.innerHTML = '<div class="cart-empty">Giỏ hàng trống</div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.emoji} ${item.name}</h4>
                    <p>${formatPrice(item.price)} × ${item.quantity}</p>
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
    cartTotal.textContent = formatPrice(total);
}

// Format price in VND
function formatPrice(amount) {
    return amount.toLocaleString('vi-VN') + '₫';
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
        alert('Giỏ hàng của bạn đang trống!');
        return;
    }

    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');

    // Populate order summary
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.emoji} ${item.name} × ${item.quantity}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotal.textContent = formatPrice(total);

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
    alert(`Cảm ơn bạn đã đặt hàng, ${orderData.customer.name}!\n\nĐơn hàng của bạn đã được tiếp nhận và sẽ được xử lý trong thời gian sớm nhất.\n\nTổng đơn hàng: ${formatPrice(orderData.total)}\n\nBạn sẽ nhận được email xác nhận tại ${orderData.customer.email}`);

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
    let text = `🍵 ĐƠN HÀNG MỚI - UPTEA\n\n`;
    text += `📋 CHI TIẾT ĐƠN HÀNG\n`;
    text += `Ngày: ${new Date(orderData.orderDate).toLocaleString('vi-VN')}\n\n`;
    
    text += `👤 THÔNG TIN KHÁCH HÀNG\n`;
    text += `Họ tên: ${orderData.customer.name}\n`;
    text += `Email: ${orderData.customer.email}\n`;
    text += `Điện thoại: ${orderData.customer.phone}\n`;
    text += `Địa chỉ: ${orderData.customer.address}\n`;
    if (orderData.customer.notes) {
        text += `Ghi chú: ${orderData.customer.notes}\n`;
    }
    
    text += `\n🛒 SẢN PHẨM ĐẶT MUA\n`;
    orderData.items.forEach(item => {
        text += `${item.emoji} ${item.name} × ${item.quantity} = ${formatPrice(item.price * item.quantity)}\n`;
    });
    
    text += `\n💰 TỔNG CỘNG: ${formatPrice(orderData.total)}\n`;
    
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
