/**
 * Cart Management for Toko Herbal Fatih
 * Simple LocalStorage-based cart system
 */

const CART_KEY = 'herbal_fatih_cart';
const ORDERS_KEY = 'herbal_fatih_orders';

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Add item to cart
function addToCart(product) {
    const cart = getCart();
    
    // Check if product already exists in cart
    const existingProduct = cart.find(item => item.id === product.id);
    
    if (existingProduct) {
        // Increase quantity if product exists
        existingProduct.quantity += product.quantity || 1;
    } else {
        // Add new product to cart
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: product.quantity || 1
        });
    }
    
    saveCart(cart);
    updateCartCount();
    
    return cart;
}

// Remove item from cart
function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
    updateCartCount();
    return updatedCart;
}

// Update item quantity
function updateQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        if (quantity > 0) {
            item.quantity = quantity;
        } else {
            // Remove item if quantity is 0
            return removeFromCart(productId);
        }
    }
    
    saveCart(cart);
    updateCartCount();
    return cart;
}

// Clear cart
function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartCount();
}

// Get cart total items
function getCartTotalItems() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Get cart total price
function getCartTotalPrice() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart count in the UI
function updateCartCount() {
    const totalItems = getCartTotalItems();
    
    // Update all cart count elements
    document.querySelectorAll('#cart-count, #cart-count-mobile').forEach(element => {
        element.textContent = totalItems;
    });
    
    // Also update cart count in mobile menu if exists
    const mobileCartCount = document.getElementById('cart-count-mobile');
    if (mobileCartCount) {
        mobileCartCount.textContent = totalItems;
    }
    
    return totalItems;
}

// Check if cart is empty
function isCartEmpty() {
    return getCart().length === 0;
}

// Export functions for use in other files
window.getCart = getCart;
window.saveCart = saveCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.clearCart = clearCart;
window.getCartTotalItems = getCartTotalItems;
window.getCartTotalPrice = getCartTotalPrice;
window.updateCartCount = updateCartCount;
window.isCartEmpty = isCartEmpty;