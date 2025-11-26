// Admin Panel Script

// Check authentication (simple demo - in production, use proper auth)
window.addEventListener('load', function() {
    const adminAuth = sessionStorage.getItem('adminAuth');
    if (!adminAuth) {
        const password = prompt('Enter admin password:');
        if (password === 'admin123') { // Change this to a secure password!
            sessionStorage.setItem('adminAuth', 'true');
        } else {
            alert('Invalid password!');
            window.location.href = '../index.html';
        }
    }
    
    initializeAdmin();
});

function logoutAdmin() {
    sessionStorage.removeItem('adminAuth');
    window.location.href = '../index.html';
}

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all menu items
    document.querySelectorAll('.admin-menu-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked menu item
    event.target.classList.add('active');
    
    // Load content for the tab
    if (tabName === 'inventory') {
        loadInventory();
    } else if (tabName === 'orders') {
        loadOrders();
    } else if (tabName === 'messages') {
        loadMessages();
    } else if (tabName === 'products') {
        loadProducts();
    }
}

function initializeAdmin() {
    loadInventory();
}

// INVENTORY MANAGEMENT
function loadInventory() {
    // Access products from the main site's products array
    let products = [
        { id: 1, name: "Stickers", price: 3.00, quantity: 50 },
        { id: 2, name: "Sticky Notes", price: 3.00, quantity: 100 },
        { id: 3, name: "Aesthetic Tote Bag", price: 14.99, quantity: 10 },
        { id: 4, name: "T shirts", price: 24.99, quantity: 20 },
        { id: 5, name: "Key Chains", price: 5.00, quantity: 40 },
        { id: 6, name: "Custom Phone Case", price: 19.99, quantity: 25 },
        { id: 7, name: "Product", price: 67, quantity: 25 },
        { id: 8, name: "Product", price: 420.69, quantity: 35 }
    ];
    
    const inventory = JSON.parse(localStorage.getItem('inventory')) || {};
    
    // Update quantities from saved inventory
    products.forEach(product => {
        if (inventory[product.id]) {
            product.quantity = inventory[product.id];
        }
    });
    
    const inventoryGrid = document.getElementById('inventoryGrid');
    inventoryGrid.innerHTML = '';
    
    products.forEach(product => {
        const item = document.createElement('div');
        item.className = 'inventory-item';
        item.innerHTML = `
            <div class="inventory-item-name">${product.name}</div>
            <div class="inventory-info">
                <div class="inventory-info-row">
                    <span class="inventory-info-label">Price:</span>
                    <span class="inventory-info-value">$${product.price.toFixed(2)}</span>
                </div>
                <div class="inventory-info-row">
                    <span class="inventory-info-label">Current Stock:</span>
                    <span class="inventory-info-value" id="stock-${product.id}">${product.quantity}</span>
                </div>
            </div>
            <div class="quantity-input-group">
                <input type="number" id="qty-input-${product.id}" value="${product.quantity}" min="0">
                <button onclick="updateInventory(${product.id})">UPDATE</button>
            </div>
        `;
        inventoryGrid.appendChild(item);
    });
}

function updateInventory(productId) {
    const newQuantity = parseInt(document.getElementById(`qty-input-${productId}`).value);
    
    let inventory = JSON.parse(localStorage.getItem('inventory')) || {};
    inventory[productId] = newQuantity;
    localStorage.setItem('inventory', JSON.stringify(inventory));
    
    document.getElementById(`stock-${productId}`).textContent = newQuantity;
    
    alert('Inventory updated successfully!');
}

// ORDERS MANAGEMENT
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const ordersList = document.getElementById('ordersList');
    ordersList.innerHTML = '';
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p style="text-align: center; color: #999;">No orders yet</p>';
        return;
    }
    
    orders.forEach(order => {
        const orderDate = new Date(order.timestamp).toLocaleString();
        const orderDiv = document.createElement('div');
        orderDiv.className = 'order-item';
        
        let itemsHTML = '';
        order.items.forEach(item => {
            itemsHTML += `
                <div class="order-item-row">
                    <span>${item.name} x${item.cartQuantity}</span>
                    <span>$${(item.price * item.cartQuantity).toFixed(2)}</span>
                </div>
            `;
        });
        
        const subtotal = order.items.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);
        const tax = subtotal * 0.1;
        const total = subtotal + tax;
        
        orderDiv.innerHTML = `
            <div class="order-header">
                <span class="order-id">${order.id}</span>
                <span class="order-status">${order.status.toUpperCase()}</span>
            </div>
            <div class="order-details">
                <p><strong>Customer:</strong> ${order.customer.name}</p>
                <p><strong>Email:</strong> ${order.customer.email}</p>
                <p><strong>Address:</strong> ${order.customer.address.line1}, ${order.customer.address.city}, ${order.customer.address.state} ${order.customer.address.postal_code}</p>
                <p><strong>Date:</strong> ${orderDate}</p>
            </div>
            <div class="order-items">
                ${itemsHTML}
                <div class="order-item-row" style="border-top: 1px solid #ddd; padding-top: 0.5rem; margin-top: 0.5rem; font-weight: bold;">
                    <span>Total</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
            </div>
        `;
        ordersList.appendChild(orderDiv);
    });
}

// MESSAGES MANAGEMENT
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    const messagesList = document.getElementById('messagesList');
    messagesList.innerHTML = '';
    
    if (messages.length === 0) {
        messagesList.innerHTML = '<p style="text-align: center; color: #999;">No messages yet</p>';
        return;
    }
    
    messages.forEach((message, index) => {
        const messageDate = new Date(message.timestamp).toLocaleString();
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-item';
        messageDiv.innerHTML = `
            <div class="message-header">
                <div class="message-from">${message.name}</div>
                <div class="message-subject">Service: ${capitalizeFirst(message.service)}</div>
            </div>
            <div class="message-body">
                ${message.message}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="message-time">${messageDate}</span>
                <p style="margin: 0; color: #666; font-size: 0.9rem;">Email: <a href="mailto:${message.email}">${message.email}</a></p>
            </div>
        `;
        messagesList.appendChild(messageDiv);
    });
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// PRODUCTS MANAGEMENT
function loadProducts() {
    let products = JSON.parse(localStorage.getItem('products')) || [
        { id: 1, name: "Paradise Sticker Pack", description: "Set of 10 beautiful stickers", price: 8.99, quantity: 50, customizable: false },
        { id: 2, name: "Soul Sticky Notes", description: "100 pages per pad", price: 5.99, quantity: 100, customizable: false },
        { id: 3, name: "Aesthetic Tote Bag", description: "Large canvas bag", price: 14.99, quantity: 30, customizable: false },
        { id: 4, name: "Art Print - Paradise", description: "11x14 inch framed print", price: 24.99, quantity: 20, customizable: false },
        { id: 5, name: "Ceramic Mug", description: "11oz ceramic mug", price: 11.99, quantity: 40, customizable: false },
        { id: 6, name: "Bookmark Set", description: "Pack of 5 bookmarks", price: 7.99, quantity: 60, customizable: false },
        { id: 7, name: "Custom Phone Case", description: "Personalized phone case", price: 19.99, quantity: 25, customizable: true },
        { id: 8, name: "Aesthetic Pins Set", description: "Set of 4 enamel pins", price: 12.99, quantity: 35, customizable: false }
    ];
    
    const productsList = document.getElementById('productsList');
    productsList.innerHTML = '';
    
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product-item';
        productDiv.innerHTML = `
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-meta">
                    <span>Price: $${product.price.toFixed(2)}</span>
                    <span>Stock: ${product.quantity}</span>
                    <span>${product.customizable ? 'Customizable' : 'Standard'}</span>
                </div>
            </div>
            <div class="product-actions">
                <button class="edit-btn" onclick="editProduct(${product.id})">EDIT</button>
                <button class="delete-btn" onclick="deleteProduct(${product.id})">DELETE</button>
            </div>
        `;
        productsList.appendChild(productDiv);
    });
}

function showAddProductForm() {
    document.getElementById('addProductModal').classList.add('open');
}

function closeAddProductModal() {
    document.getElementById('addProductModal').classList.remove('open');
    document.getElementById('addProductForm').reset();
}

function handleAddProduct(event) {
    event.preventDefault();
    
    const newProduct = {
        id: Date.now(),
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        price: parseFloat(document.getElementById('productPrice').value),
        quantity: parseInt(document.getElementById('productQuantity').value),
        image: document.getElementById('productImage').value || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%23D4C5B9" width="100" height="100"/%3E%3C/svg%3E',
        customizable: document.getElementById('productCustomizable').checked
    };
    
    let products = JSON.parse(localStorage.getItem('products')) || [];
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    
    closeAddProductModal();
    loadProducts();
    alert('Product added successfully!');
}

function editProduct(productId) {
    alert('Edit functionality coming soon!');
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        products = products.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(products));
        loadProducts();
        alert('Product deleted successfully!');
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('addProductModal');
    if (event.target === modal) {
        modal.classList.remove('open');
    }
}
