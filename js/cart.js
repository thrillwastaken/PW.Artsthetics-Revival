// Cart Management
function openCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    sidebar.classList.add('open');
    overlay.classList.add('open');
    updateCartDisplay();
}

function closeCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
}

function updateCartDisplay() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItems = document.getElementById('cartItems');
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
        updateCartTotals();
        return;
    }
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.cartQuantity;
        subtotal += itemTotal;
        
        let customizationText = '';
        if (item.customization) {
            const design = window.phoneDesigns?.find(d => d.id === item.customization.design);
            const model = window.phoneModels?.find(m => m.id === item.customization.model);
            customizationText = `<div style="font-size: 0.8rem; color: #666; margin-top: 0.3rem;">
                Design: ${design?.name || item.customization.design}<br>
                Model: ${model?.name || item.customization.model}
            </div>`;
        }
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                ${customizationText}
                <div class="cart-item-quantity">Qty: ${item.cartQuantity}</div>
            </div>
            <button class="remove-item" data-item-id="${item.id}">Remove</button>
        `;
        
        // Add event listener for remove button
        const removeBtn = cartItem.querySelector('.remove-item');
        removeBtn.addEventListener('click', function() {
            removeFromCart(this.getAttribute('data-item-id'));
        });
        
        cartItems.appendChild(cartItem);
    });
    
    updateCartTotals();
}

function removeFromCart(itemId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    updateCartCount();
}

function updateCartTotals() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.cartQuantity;
    });
    
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;
    
    document.getElementById('subtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('tax').textContent = '$' + tax.toFixed(2);
    document.getElementById('total').textContent = '$' + total.toFixed(2);
    
    // Also update checkout page if it exists
    if (document.getElementById('checkoutSubtotal')) {
        document.getElementById('checkoutSubtotal').textContent = '$' + subtotal.toFixed(2);
        document.getElementById('checkoutTax').textContent = '$' + tax.toFixed(2);
        document.getElementById('checkoutTotal').textContent = '$' + total.toFixed(2);
    }
}

function goToCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    closeCart();
    navigateTo('checkout');
    updateCheckoutDisplay();
}

function updateCheckoutDisplay() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const checkoutList = document.getElementById('checkoutItemsList');
    
    checkoutList.innerHTML = '';
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.cartQuantity;
        subtotal += itemTotal;
        
        let customizationText = '';
        if (item.customization) {
            const design = phoneDesigns.find(d => d.id === item.customization.design);
            const model = phoneModels.find(m => m.id === item.customization.model);
            customizationText = `<div class="checkout-item-info">
                Design: ${design.name} | Model: ${model.name}
            </div>`;
        }
        
        const checkoutItem = document.createElement('div');
        checkoutItem.className = 'checkout-item';
        checkoutItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="checkout-item-image">
            <div class="checkout-item-details">
                <div class="checkout-item-name">${item.name}</div>
                ${customizationText}
                <div class="checkout-item-info">Quantity: ${item.cartQuantity}</div>
                <div class="checkout-item-price">$${itemTotal.toFixed(2)}</div>
            </div>
        `;
        checkoutList.appendChild(checkoutItem);
    });
    
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    document.getElementById('checkoutSubtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('checkoutTax').textContent = '$' + tax.toFixed(2);
    document.getElementById('checkoutTotal').textContent = '$' + total.toFixed(2);
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
