// Run this in browser console to fix cart IDs
let cart = JSON.parse(localStorage.getItem('cart')) || [];

cart = cart.map(item => {
    // If item has numeric ID, convert to string format
    if (typeof item.id === 'number') {
        return {
            ...item,
            id: `product-${item.id}`
        };
    }
    // If item.id is a string number like "3", convert it
    if (!isNaN(item.id) && !item.id.includes('-')) {
        return {
            ...item,
            id: `product-${item.id}`
        };
    }
    return item;
});

localStorage.setItem('cart', JSON.stringify(cart));
console.log('Cart fixed! Reloading...');
location.reload();
