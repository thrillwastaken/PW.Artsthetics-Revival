# 🚀 Quick Start Guide - PW Aesthetics Website

## Getting Started in 3 Steps

### Step 1: Open the Website
Simply open `index.html` in your web browser. No installation required!

```
File > Open > c:\Users\olima\Desktop\PW art\index.html
```

### Step 2: Test the Features
1. **Home Page**: Scroll down to see the banner parallax effect and welcome message fade-out
2. **Shop Page**: Click "SHOP" or "SHOP NOW" button
   - Adjust quantities with +/- buttons
   - Click any product to add to cart
   - Click "CUSTOMIZE" on the phone case to see the customization modal
3. **Contact Page**: Fill out the contact form and submit
4. **Cart**: Click "CART" in the top-right to view your items

### Step 3: Try Checkout
1. Click "PROCEED TO CHECKOUT" in the cart
2. Fill in shipping information
3. Click "COMPLETE PURCHASE" (demo payment - doesn't charge real money)

## Admin Panel Access

Navigate to: `admin/index.html`
- **Password**: `admin123`

### What You Can Do:
- ✅ View and update product inventory
- ✅ See all customer orders
- ✅ Read contact messages
- ✅ Add/edit/delete products

## Key Features Explained

### 1. Product Cards
```
[Product Image]
Product Name
Description
$Price
[  -  1  +  ] [Add to Cart]
```
- Use +/- buttons to adjust quantity before adding
- Custom phone case has "CUSTOMIZE" button instead

### 2. Phone Case Customization
- Click "CUSTOMIZE" on the phone case product
- Select a design (6 options with emojis as placeholders)
- Select a phone model (iPhone, Samsung, Google Pixel, OnePlus)
- Adjust quantity
- Click "ADD TO CART"

### 3. Shopping Cart
- Click "CART" (top-right) to open sidebar
- Shows all items with prices
- Remove individual items
- See subtotal, tax (10%), and total
- "PROCEED TO CHECKOUT" button

### 4. Contact Form
Three fields:
- Name (required)
- Email (required)
- Service Type (Commission, Custom, Collaboration, Other)
- Message (required)

Messages are saved and visible in the Admin Panel > Messages tab

## Default Products (2 rows × 4 items)

| # | Product | Price | Stock |
|---|---------|-------|-------|
| 1 | Paradise Sticker Pack | $8.99 | 50 |
| 2 | Soul Sticky Notes | $5.99 | 100 |
| 3 | Aesthetic Tote Bag | $14.99 | 30 |
| 4 | Art Print - Paradise | $24.99 | 20 |
| 5 | Ceramic Mug | $11.99 | 40 |
| 6 | Bookmark Set | $7.99 | 60 |
| 7 | **Custom Phone Case** | $19.99 | 25 |
| 8 | Aesthetic Pins Set | $12.99 | 35 |

## Customization Guide

### Change Admin Password
1. Open `js/admin.js`
2. Find line 13: `if (password === 'admin123')`
3. Change `'admin123'` to your desired password

### Change Colors
1. Open `css/styles.css`
2. Edit the `:root` CSS variables at the top:
```css
:root {
    --primary-brown: #8B6F47;      /* Main color */
    --accent-orange: #E67E22;      /* Highlight color */
    /* ... other colors ... */
}
```

### Add New Products
**Option A: Via Admin Panel**
1. Go to Admin > Products
2. Click "ADD NEW PRODUCT"
3. Fill in details
4. Click "ADD PRODUCT"

**Option B: Edit JS File**
1. Open `js/products.js`
2. Find the `products` array
3. Add a new object:
```javascript
{
    id: 9,
    name: "Your Product Name",
    description: "Product description",
    price: 29.99,
    image: "data:image/svg+xml/...", // or URL
    quantity: 50
}
```

### Change Phone Case Options
1. Open `js/products.js`
2. Edit `phoneDesigns` array (around line 20)
3. Edit `phoneModels` array (around line 27)

Example:
```javascript
const phoneDesigns = [
    { id: 'design1', name: 'Paradise', image: '🌴' },
    { id: 'design2', name: 'Soul', image: '💫' },
    // Add more...
];
```

### Update Logo
1. Replace `PW.png` with your logo file
2. The logo is automatically used in navigation and banner

## For Payment Processing (Stripe)

1. **Create Free Stripe Account**: https://stripe.com
2. **Get Test Keys**: Dashboard > Developers > API Keys
3. **Update** `js/checkout.js` line 11:
```javascript
const stripePublishableKey = 'pk_test_YOUR_KEY_HERE';
```

That's it! The payment form will work with test cards:
- Test Card: `4242 4242 4242 4242`
- Expiry: Any future date
- CVC: Any 3 digits

## Troubleshooting

### Cart doesn't show items
- Check if browser allows localStorage
- Try a different browser
- Clear browser cache and try again

### Images not loading
- Images use placeholder SVGs by default
- Add real image URLs in product data
- Update image paths in JS files

### Admin panel won't open
- Make sure you're accessing `admin/index.html`
- Check you're using the correct password
- Try incognito/private browsing mode

### Customization modal not working
- Ensure both design AND phone model are selected
- Try refreshing the page
- Check browser console for errors (F12)

## File Locations

| File | Purpose |
|------|---------|
| `index.html` | Main website page |
| `admin/index.html` | Admin dashboard |
| `css/styles.css` | Main website styles |
| `css/admin-styles.css` | Admin panel styles |
| `js/products.js` | Product data & logic |
| `js/cart.js` | Shopping cart logic |
| `js/ui.js` | Page navigation & forms |
| `js/checkout.js` | Payment processing |
| `js/admin.js` | Admin panel logic |
| `README.md` | Full documentation |

## Next Steps

1. ✅ Test the website in your browser
2. ✅ Try adding items to cart
3. ✅ Check admin panel
4. ✅ Customize colors/products as needed
5. 🔐 Set a strong admin password
6. 💳 Set up Stripe for real payments
7. 📤 Deploy to hosting service (Netlify, Vercel, etc.)

## Hosting Options

- **Netlify**: Free, easy deployment, drag & drop
- **Vercel**: Free, optimized for modern web
- **GitHub Pages**: Free, requires git knowledge
- **Traditional Hosting**: GoDaddy, Bluehost, etc.

All of these support static HTML/CSS/JS sites perfectly!

---

**Need help?** Check the README.md file for more detailed information.

Enjoy your new website! 🎨
