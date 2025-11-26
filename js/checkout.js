// Stripe Payment Integration
let stripe;
let elements;
let cardElement;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Stripe
    // Replace with your actual Stripe publishable key
    const stripePublishableKey = 'pk_test_51234567890abcdefg'; // REPLACE WITH YOUR KEY
    
    stripe = Stripe(stripePublishableKey);
    elements = stripe.elements();
    cardElement = elements.create('card');
    
    const cardElementContainer = document.getElementById('card-element');
    if (cardElementContainer) {
        cardElement.mount('#card-element');
        
        // Handle errors
        cardElement.addEventListener('change', function(event) {
            const displayError = document.getElementById('card-errors');
            if (displayError) {
                if (event.error) {
                    displayError.textContent = event.error.message;
                } else {
                    displayError.textContent = '';
                }
            }
        });
    }
    
    // Handle form submission
    const shippingForm = document.getElementById('shippingForm');
    if (shippingForm) {
        shippingForm.addEventListener('submit', handleCheckoutSubmit);
    }
});

async function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    // Disable submit button to prevent multiple submissions
    const submitButton = e.target.querySelector('.payment-button');
    submitButton.disabled = true;
    submitButton.textContent = 'Processing...';
    
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        if (cart.length === 0) {
            alert('Your cart is empty!');
            submitButton.disabled = false;
            submitButton.textContent = 'COMPLETE PURCHASE';
            return;
        }
        
        // Calculate total
        let subtotal = 0;
        cart.forEach(item => {
            subtotal += item.price * item.cartQuantity;
        });
        const total = subtotal * 1.1; // Including 10% tax
        
        // Get customer information
        const customerData = {
            name: `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}`,
            email: 'customer@example.com', // You should get this from a form field
            address: {
                line1: document.getElementById('address').value,
                city: document.getElementById('city').value,
                state: document.getElementById('state').value,
                postal_code: document.getElementById('zip').value,
                country: document.getElementById('country').value
            }
        };
        
        // Create payment method
        const { paymentMethod, error } = await stripe.createPaymentMethod({
            type: 'card',
            card: cardElement,
            billing_details: {
                name: customerData.name,
                address: customerData.address
            }
        });
        
        if (error) {
            document.getElementById('card-errors').textContent = error.message;
            submitButton.disabled = false;
            submitButton.textContent = 'COMPLETE PURCHASE';
            return;
        }
        
        // In a real application, you would send this to your server
        // For demo purposes, we'll simulate a successful payment
        processPaymentDemo(paymentMethod, total, customerData);
        
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred during checkout. Please try again.');
        submitButton.disabled = false;
        submitButton.textContent = 'COMPLETE PURCHASE';
    }
}

function processPaymentDemo(paymentMethod, total, customerData) {
    // Simulate payment processing
    setTimeout(() => {
        // In production, this would be handled by your backend
        const order = {
            id: 'ORD-' + Date.now(),
            paymentMethodId: paymentMethod.id,
            amount: (total * 100).toFixed(0), // Convert to cents
            currency: 'usd',
            customer: customerData,
            items: JSON.parse(localStorage.getItem('cart')),
            status: 'completed',
            timestamp: new Date().toISOString()
        };
        
        // Save order
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Clear cart
        localStorage.setItem('cart', JSON.stringify([]));
        
        // Update inventory
        order.items.forEach(item => {
            const product = window.getProducts?.().find(p => p.id === item.id);
            if (product) {
                let inventory = JSON.parse(localStorage.getItem('inventory')) || {};
                inventory[item.id] = (inventory[item.id] || product.quantity) - item.cartQuantity;
                localStorage.setItem('inventory', JSON.stringify(inventory));
            }
        });
        
        // Show success message
        showOrderSuccess(order);
    }, 2000);
}

function showOrderSuccess(order) {
    const submitButton = document.querySelector('.payment-button');
    submitButton.disabled = false;
    submitButton.textContent = 'COMPLETE PURCHASE';
    
    alert(`Order placed successfully!\n\nOrder ID: ${order.id}\n\nThank you for your purchase!`);
    
    // Clear form
    document.getElementById('shippingForm').reset();
    
    // Update cart display
    updateCartCount();
    
    // Redirect to home
    setTimeout(() => {
        navigateTo('home');
    }, 1000);
}

// Utility function to send payment to server (for production use)
async function sendPaymentToServer(paymentMethodId, total, customerData) {
    try {
        const response = await fetch('/api/process-payment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                paymentMethodId: paymentMethodId,
                amount: (total * 100).toFixed(0), // Convert to cents
                currency: 'usd',
                customer: customerData,
                items: JSON.parse(localStorage.getItem('cart'))
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showOrderSuccess(result.order);
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        console.error('Payment error:', error);
        throw error;
    }
}
