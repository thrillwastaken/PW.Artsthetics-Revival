// Product Database... JOMIL WHERE ARE THE MERCHANDISE
const products = [
    {
        id: 1,
        name: "Stickers",
        description: "Beautiful sticker designs",
        price: 8.99,
        image: "./images/Products/Stickers/palau.jpeg",
        isExpandable: true,
        designs: [
            { id: 'sticker-paradise', name: 'Palau', image: './images/Products/Stickers/palau.jpeg', price: 3.00, quantity: 50 },
            { id: 'sticker-soul', name: 'Allow Yourself to Grow', image: './images/Products/Stickers/allow yourself to grow.jpeg', price: 3.00, quantity: 45 },
            { id: 'sticker-tropical', name: 'Camera One', image: './images/Products/Stickers/camera one.jpeg', price: 3.00, quantity: 40 },
            { id: 'sticker-botanical', name: 'What Was This Again', image: './images/Products/Stickers/what was this again.jpeg', price: 3.00, quantity: 55 }
        ]
    },
    {
        id: 2,
        name: "Sticky Notes",
        description: "Creative sticky note designs",
        price: 5.99,
        image: './images/Products/Sticky Notes/sticky situation.jpeg',
        isExpandable: true,
        designs: [
            { id: 'notes-green', name: 'sticky situation', price: 3.00, quantity: 100, image:'./images/Products/Sticky Notes/sticky situation.jpeg' },
            { id: 'notes-blue', name: 'Discombobulation', price: 3.00, quantity: 90, image:'./images/Products/Sticky Notes/discombobulation.jpeg' },
        
        ]
    },
    {
        id: 3,
        name: "Aesthetic Tote Bag",
        description: "Large canvas bag",
        price: 14.99,
        image: './images/Products/Bags/RUR Tote.jpeg',
        quantity:10
    },
    {
        id: 4,
        name: "T shirts",
        description: "Belau inspired graphic tee",
        price: 24.99,
        image: "./images/Products/if i had one.png",
        quantity: 20
    },
    {
        id: 5,
        name: "Key Chains",
        description: "Aesthetic acrylic key chains",
        price: 5.00,
        image: "./images/Products/keychain/2025 Microcup Key Chain.jpg",
        quantity: 40
    },
    {
        id: 6,
        name: "Custom Phone Case",
        description: "Personalized phone case",
        price: 19.99,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23E67E22' width='100' height='100'/%3E%3Crect x='15' y='10' width='70' height='80' rx='5' fill='%238B6F47'/%3E%3Ccircle cx='50' cy='85' r='3' fill='%23E8DFD5'/%3E%3C/svg%3E",
        isCustomizable: true,
        quantity: 25
    },
    {
        id: 7,
        name: "Product",
        description: "Description",
        price: 67,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23E67E22' width='100' height='100'/%3E%3Crect x='15' y='10' width='70' height='80' rx='5' fill='%238B6F47'/%3E%3Ccircle cx='50' cy='85' r='3' fill='%23E8DFD5'/%3E%3C/svg%3E",
        isCustomizable: true,
        quantity: 25
    },
    {
        id: 8,
        name: "Product",
        description: "Description",
        price: 420.69,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23D4C5B9' width='100' height='100'/%3E%3Ccircle cx='30' cy='30' r='15' fill='%238B6F47'/%3E%3Ccircle cx='70' cy='30' r='15' fill='%232B8A99'/%3E%3Ccircle cx='30' cy='70' r='15' fill='%23E67E22'/%3E%3Ccircle cx='70' cy='70' r='15' fill='%235C4A35'/%3E%3C/svg%3E",
        quantity: 35
    }
];

// Phone Case Customization Options
const phoneDesigns = [
    { id: 'design1', name: 'Paradise', image: '🌴' },
    { id: 'design2', name: 'Soul', image: '💫' },
    { id: 'design3', name: 'Tropical', image: '🌺' },
    { id: 'design4', name: 'Geometric', image: '🔷' },
    { id: 'design5', name: 'Botanical', image: '🌿' },
    { id: 'design6', name: 'Abstract', image: '🎨' }
];

const phoneModels = [
    { id: 'iphone14', name: 'iPhone 14', image: '📱' },
    { id: 'iphone14pro', name: 'iPhone 14 Pro', image: '📱' },
    { id: 'iphone13', name: 'iPhone 13', image: '📱' },
    { id: 'samsung21', name: 'Samsung S21', image: '📱' },
    { id: 'pixel6', name: 'Google Pixel 6', image: '📱' },
    { id: 'oneplus', name: 'OnePlus 10', image: '📱' }
];

// Initialize products on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeProducts();
    initializePhoneCustomization();
    loadInventory();
});

function initializeProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const featuredProducts = document.getElementById('featuredProducts');
    
    // Clear existing products
    productsGrid.innerHTML = '';
    featuredProducts.innerHTML = '';
    
    // Create product cards
    products.forEach(product => {
        const card = createProductCard(product);
        productsGrid.appendChild(card);
        
        // Add first 4 to featured section
        if (product.id <= 4) {
            const featuredCard = createProductCard(product, true);
            featuredProducts.appendChild(featuredCard);
        }
    });
}

function createProductCard(product, isFeatured = false) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.productId = product.id;
    
    if (product.isExpandable) {
        // Expandable card (Stickers or Sticky Notes) - Opens modal on click
        card.innerHTML = `
            <div class="expandable-header" onclick="openDesignModal(${product.id})">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <span class="expand-indicator">► VIEW DESIGNS</span>
                </div>
            </div>
        `;
    } else if (product.isCustomizable) {
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-controls">
                    <button class="add-to-cart-btn custom-button" onclick="openPhoneCustomModal(${product.id})">CUSTOMIZE</button>
                </div>
            </div>
        `;
    } else {
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-controls">
                    <div class="quantity-control">
                        <button onclick="decreaseQuantity(this)">-</button>
                        <input type="number" class="quantity-input" value="1" min="1" max="${product.quantity}" readonly>
                        <button onclick="increaseQuantity(this)">+</button>
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id}, this)">ADD TO CART</button>
                </div>
            </div>
        `;
    }
    
    return card;
}

function increaseQuantity(button) {
    const input = button.parentElement.querySelector('.quantity-input');
    const max = parseInt(input.max);
    if (parseInt(input.value) < max) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseQuantity(button) {
    const input = button.parentElement.querySelector('.quantity-input');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function openDesignModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.designs) return;
    
    const modal = document.getElementById('designModal');
    const title = document.getElementById('designModalTitle');
    const grid = document.getElementById('modalDesignsGrid');
    
    title.textContent = product.name;
    grid.innerHTML = '';
    
    // Create design cards in modal
    product.designs.forEach(design => {
        const designCard = document.createElement('div');
        designCard.className = 'modal-design-card';
        const designImage = design.image ? `<img src="${design.image}" alt="${design.name}" style="width: 100%; height: 100%; object-fit: cover;">` : `<div style="background: linear-gradient(135deg, var(--light-tan), var(--cream)); display: flex; align-items: center; justify-content: center; font-size: 3rem;">${design.name.charAt(0)}</div>`;
        designCard.innerHTML = `
            <div class="modal-design-image">${designImage}</div>
            <div class="modal-design-info">
                <h3>${design.name}</h3>
                <p class="modal-design-price">$${design.price.toFixed(2)}</p>
                <div class="modal-design-controls">
                    <div class="quantity-control">
                        <button onclick="decreaseDesignQuantity(this)">−</button>
                        <input type="number" class="design-quantity" value="1" min="1" max="${design.quantity}" readonly>
                        <button onclick="increaseDesignQuantity(this)">+</button>
                    </div>
                    <button class="add-to-cart-btn custom-button" onclick="addDesignToCartFromModal('${design.id}', ${product.id}, '${design.name}', ${design.price}, '${design.image || ''}', this)">ADD TO CART</button>
                </div>
            </div>
        `;
        grid.appendChild(designCard);
    });
    
    modal.classList.add('active');
}

function closeDesignModal() {
    const modal = document.getElementById('designModal');
    modal.classList.remove('active');
}

function increaseDesignQuantity(button) {
    const input = button.parentElement.querySelector('.design-quantity');
    const max = parseInt(input.max);
    if (parseInt(input.value) < max) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseDesignQuantity(button) {
    const input = button.parentElement.querySelector('.design-quantity');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function addDesignToCart(designId, productId, designName, price, button) {
    const designCard = button.closest('.design-card');
    const quantityInput = designCard.querySelector('.design-quantity');
    const quantity = parseInt(quantityInput.value);
    
    const product = products.find(p => p.id === parseInt(productId));
    const design = product.designs.find(d => d.id === designId);
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const cartItemId = `${designId}`;
    const existingItem = cart.find(item => item.id === cartItemId);
    
    if (existingItem) {
        existingItem.cartQuantity += quantity;
    } else {
        cart.push({
            id: cartItemId,
            name: `${product.name} - ${designName}`,
            price: price,
            image: design.image || product.image,
            cartQuantity: quantity,
            design: designName
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show success message
    const originalText = button.textContent;
    button.textContent = '✓ ADDED';
    button.style.backgroundColor = '#27ae60';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
    }, 1500);
}

function addDesignToCartFromModal(designId, productId, designName, price, designImage, button) {
    const designCard = button.closest('.modal-design-card');
    const quantityInput = designCard.querySelector('.design-quantity');
    const quantity = parseInt(quantityInput.value);
    
    const product = products.find(p => p.id === parseInt(productId));
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const cartItemId = `${designId}`;
    const existingItem = cart.find(item => item.id === cartItemId);
    
    if (existingItem) {
        existingItem.cartQuantity += quantity;
    } else {
        cart.push({
            id: cartItemId,
            name: `${product.name} - ${designName}`,
            price: price,
            image: designImage || product.image,
            cartQuantity: quantity,
            design: designName
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    
    // Show success message
    const originalText = button.textContent;
    button.textContent = '✓ ADDED';
    button.style.backgroundColor = '#27ae60';
    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
    }, 2000);
}

function initializePhoneCustomization() {
    const designGrid = document.getElementById('designGrid');
    const modelGrid = document.getElementById('modelGrid');
    
    designGrid.innerHTML = '';
    modelGrid.innerHTML = '';
    
    phoneDesigns.forEach(design => {
        const div = document.createElement('div');
        div.className = 'design-option';
        div.dataset.designId = design.id;
        div.innerHTML = `
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">${design.image}</div>
            <span>${design.name}</span>
        `;
        div.onclick = () => selectDesign(design.id);
        designGrid.appendChild(div);
    });
    
    phoneModels.forEach(model => {
        const div = document.createElement('div');
        div.className = 'model-option';
        div.dataset.modelId = model.id;
        div.innerHTML = `
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">${model.image}</div>
            <span>${model.name}</span>
        `;
        div.onclick = () => selectModel(model.id);
        modelGrid.appendChild(div);
    });
}

function selectDesign(designId) {
    document.querySelectorAll('.design-option').forEach(el => {
        el.classList.remove('selected');
    });
    document.querySelector(`[data-design-id="${designId}"]`).classList.add('selected');
    window.selectedDesign = designId;
}

function selectModel(modelId) {
    document.querySelectorAll('.model-option').forEach(el => {
        el.classList.remove('selected');
    });
    document.querySelector(`[data-model-id="${modelId}"]`).classList.add('selected');
    window.selectedModel = modelId;
}

function increaseCustomQuantity() {
    const input = document.getElementById('customQuantity');
    input.value = parseInt(input.value) + 1;
}

function decreaseCustomQuantity() {
    const input = document.getElementById('customQuantity');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function openPhoneCustomModal(productId) {
    const modal = document.getElementById('phoneCustomModal');
    modal.classList.add('open');
    window.customPhoneProductId = productId;
    window.selectedDesign = null;
    window.selectedModel = null;
    document.getElementById('customQuantity').value = '1';
    
    // Reset selections
    document.querySelectorAll('.design-option, .model-option').forEach(el => {
        el.classList.remove('selected');
    });
}

function closePhoneCustomModal() {
    const modal = document.getElementById('phoneCustomModal');
    modal.classList.remove('open');
}

function addCustomPhoneCaseToCart() {
    if (!window.selectedDesign || !window.selectedModel) {
        alert('Please select both a design and phone model!');
        return;
    }
    
    const quantity = parseInt(document.getElementById('customQuantity').value);
    const product = products.find(p => p.id === window.customPhoneProductId);
    
    const customProduct = {
        ...product,
        id: `${product.id}-${window.selectedDesign}-${window.selectedModel}-${Date.now()}`,
        quantity: quantity,
        customization: {
            design: window.selectedDesign,
            model: window.selectedModel
        }
    };
    
    addCustomItemToCart(customProduct);
    closePhoneCustomModal();
}

function addToCart(productId, button = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let quantity = 1;
    if (button) {
        const card = button.closest('.product-card');
        const quantityInput = card.querySelector('.quantity-input');
        quantity = parseInt(quantityInput.value);
    }
    
    // Add to cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const cartItemId = `product-${product.id}`;
    const existingItem = cart.find(item => item.id === cartItemId);
    if (existingItem) {
        existingItem.cartQuantity += quantity;
    } else {
        cart.push({
            id: cartItemId,
            name: product.name,
            price: product.price,
            image: product.image,
            cartQuantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    
    // Show success message
    if (button) {
        const originalText = button.textContent;
        button.textContent = '✓ ADDED';
        button.style.backgroundColor = '#27ae60';
        setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '';
        }, 2000);
    }
}

function addCustomItemToCart(customProduct) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Generate unique ID for custom phone case with customization details
    const customItemId = `custom-${customProduct.id}-${customProduct.customization.design}-${customProduct.customization.model}`;
    
    const existingItem = cart.find(item => item.id === customItemId);
    
    if (existingItem) {
        existingItem.cartQuantity += customProduct.quantity;
    } else {
        cart.push({
            id: customItemId,
            name: customProduct.name,
            price: customProduct.price,
            image: customProduct.image,
            cartQuantity: customProduct.quantity,
            customization: customProduct.customization
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    
    alert('Custom phone case added to cart!');
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.cartQuantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Load inventory and update UI
function loadInventory() {
    const inventory = JSON.parse(localStorage.getItem('inventory')) || {};
    
    products.forEach(product => {
        if (inventory[product.id]) {
            product.quantity = inventory[product.id];
        }
    });
    
    initializeProducts();
}

// Export products for admin panel
window.getProducts = () => products;

// Clear cart and reload
function clearCart() {
    localStorage.removeItem('cart');
    location.reload();
}
