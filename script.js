// Product data
const products = [
    {
        id: 1,
        name: "Smartphone",
        price: 599.99,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Latest smartphone with high-resolution display and advanced cameras"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Premium quality headphones with noise cancellation technology"
    },
    {
        id: 3,
        name: "Smart Watch",
        price: 249.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Feature-rich smartwatch that tracks your health and notifications"
    },
    {
        id: 4,
        name: "Digital Camera",
        price: 799.99,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Professional camera with high resolution for photography enthusiasts"
    },
    {
        id: 5,
        name: "Mechanical Keyboard",
        price: 119.99,
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Mechanical keyboard with customizable RGB lighting"
    },
    {
        id: 6,
        name: "Gaming Mouse",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Precision gaming mouse with high DPI sensor"
    },
    {
        id: 7,
        name: "Wireless Earbuds",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "True wireless earbuds with crystal clear sound and long battery life"
    },
    {
        id: 8,
        name: "Laptop",
        price: 999.99,
        image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Ultra-thin laptop with powerful performance and stunning display"
    },
    {
        id: 9,
        name: "Tablet",
        price: 399.99,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Versatile tablet perfect for work and entertainment"
    },
    {
        id: 10,
        name: "Bluetooth Speaker",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Portable speaker with 360° sound and waterproof design"
    },
    {
        id: 11,
        name: "Fitness Tracker",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Track your activity, sleep, and heart rate with this sleek device"
    },
    {
        id: 12,
        name: "External Hard Drive",
        price: 119.99,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "High-capacity storage solution for all your files and backups"
    },
    {
        id: 13,
        name: "Gaming Console",
        price: 499.99,
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Next-generation gaming console with stunning graphics"
    },
    {
        id: 14,
        name: "VR Headset",
        price: 349.99,
        image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Immersive virtual reality experience for gaming and entertainment"
    },
    {
        id: 15,
        name: "Drone",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "4K camera drone with GPS and intelligent flight modes"
    },
    {
        id: 16,
        name: "Smart Home Hub",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Control your smart home devices with voice commands"
    }
];

// Storage variables
let cart = [];
let cartCount = 0;
let cartTotal = 0;

// DOM elements
const productsContainer = document.getElementById('productsContainer');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const contactForm = document.getElementById('contactForm');

// Initialize store
function initStore() {
    displayProducts();
    loadCart();
    setupEventListeners();
}

// Display products
function displayProducts() {
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p class="product-description">${product.description}</p>
                <button class="btn add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productsContainer.appendChild(productCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Open and close cart
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('open');
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('open');
    });
    
    // Add product to cart
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        }
        
        if (e.target.classList.contains('remove-from-cart')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        }
    });
    
    // Checkout process
    checkoutBtn.addEventListener('click', checkout);
    
    // Contact form submission
    contactForm.addEventListener('submit', handleContactForm);
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`Added ${product.name} to cart`);
}

// Remove product from cart
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        const item = cart[itemIndex];
        
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            cart.splice(itemIndex, 1);
        }
        
        updateCart();
    }
}

// Update cart
function updateCart() {
    cartCount = 0;
    cartTotal = 0;
    
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        cartCount += item.quantity;
        cartTotal += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</p>
            </div>
            <button class="cart-item-remove remove-from-cart" data-id="${item.id}">&times;</button>
        `;
        cartItems.appendChild(cartItem);
    });
    
    document.querySelector('.cart-count').textContent = cartCount;
    cartTotalElement.textContent = cartTotal.toFixed(2);
    
    saveCart();
}

// Checkout process
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some products first!');
        return;
    }
    
    alert(`Thank you for your purchase! Total: $${cartTotal.toFixed(2)}`);
    cart = [];
    updateCart();
    cartModal.classList.remove('open');
}

// Handle contact form
function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Here you would typically send the data to a server
    alert(`Thank you ${name}! We'll get back to you soon`);
    contactForm.reset();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--success-color);
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Initialize store when page loads
document.addEventListener('DOMContentLoaded', initStore);
