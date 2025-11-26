# PW Aesthetics - Artist E-Commerce Website

A beautiful, responsive website for an independent artist to showcase and sell merchandise including stickers, sticky notes, tote bags, art prints, mugs, bookmarks, custom phone cases, and pins.

## Features

### 🏠 Home Page
- Hero banner with parallax scroll effect
- Welcome message that fades on scroll
- Featured products section
- Call-to-action button to shop

### 🛍️ Shop Page
- 4-column product grid (responsive)
- 8 pre-loaded products (2 rows × 4 items)
- Quantity controls on each product card
- Add to cart functionality
- **Special Feature**: Custom phone case product with expandable customization modal
  - Choose from 6 design options
  - Select from 6 phone model options
  - Adjust quantity before adding to cart

### 🛒 Shopping Cart
- Sidebar cart display
- Real-time cart updates
- Remove items from cart
- Summary with subtotal, tax (10%), and total
- Proceed to checkout button

### 💳 Checkout Page
- Order summary with itemized list
- Shipping information form
- **Payment Integration**: Stripe ready (see setup below)
- Order confirmation with order ID
- Automatic inventory deduction upon successful purchase

### 📧 Contact Page
- Professional contact form
- Service type selection:
  - Art Commission
  - Custom Merchandise
  - Collaboration
  - Other Inquiry
- Contact information display
- Message storage in browser

### ⚙️ Admin Panel
- **Access**: Navigate to `/admin/index.html`
- **Password**: `admin123` (Change this in `js/admin.js` line 13)

#### Admin Features:
1. **Inventory Management**
   - View all products with current stock
   - Update quantities in real-time
   - Track stock levels

2. **Orders Management**
   - View all placed orders
   - See order details (customer info, shipping address, items)
   - Order status and totals

3. **Messages Management**
   - View contact form submissions
   - See service type and customer details
   - Direct email links

4. **Products Management**
   - Add new products with details
   - Edit existing products
   - Delete products
   - Toggle customizable flag

## File Structure

```
PW art/
├── index.html                 # Main website
├── css/
│   ├── styles.css            # Main styles
│   └── admin-styles.css      # Admin panel styles
├── js/
│   ├── products.js           # Product data and initialization
│   ├── cart.js               # Cart management
│   ├── ui.js                 # UI navigation and interactions
│   ├── checkout.js           # Payment processing
│   └── admin.js              # Admin panel functionality
├── admin/
│   └── index.html            # Admin dashboard
├── fonts/
│   └── ProtestRiot-Regular.ttf  # Custom font
├── images/                   # Product images folder
└── PW.png                    # Logo image
```

## Setup Instructions

### 1. Basic Setup (No Payment)
The website works out of the box with local storage for cart and inventory management. Just open `index.html` in a web browser.

### 2. Payment Integration with Stripe (Recommended)

#### Step 1: Create Stripe Account
1. Go to [stripe.com](https://stripe.com)
2. Sign up for a free account
3. Navigate to Developers > API Keys
4. Copy your **Publishable Key**

#### Step 2: Update Stripe Key
Edit `js/checkout.js` (line 11):
```javascript
const stripePublishableKey = 'pk_test_YOUR_PUBLISHABLE_KEY_HERE';
```

#### Step 3: Set Up Backend (For Production)
For production, you'll need a backend server to:
- Securely handle payment method creation
- Create and confirm payment intents
- Update inventory database
- Send confirmation emails

Example endpoint: `/api/process-payment`

The current implementation includes a demo payment processor (`processPaymentDemo` in `checkout.js`).

### 3. Admin Panel Setup
1. Navigate to `admin/index.html`
2. Enter password: `admin123`
3. To change password, edit `js/admin.js` line 13

### 4. Customizing the Site

#### Change Font
Replace `fonts/ProtestRiot-Regular.ttf` with your preferred font and update the `@font-face` rule in CSS files.

#### Change Colors
Edit the CSS variables in `css/styles.css`:
```css
:root {
    --primary-brown: #8B6F47;
    --dark-brown: #5C4A35;
    --light-tan: #D4C5B9;
    --cream: #E8DFD5;
    --accent-teal: #2B8A99;
    --accent-orange: #E67E22;
    --text-dark: #2C2416;
    --white: #FFFFFF;
}
```

#### Update Logo
Replace `PW.png` with your logo file and update references in `index.html` and admin files.

#### Add Products
1. **Via Admin Panel**: Use "Add New Product" button
2. **Via Code**: Edit the `products` array in `js/products.js`

#### Customize Phone Case Options
Edit `phoneDesigns` and `phoneModels` in `js/products.js`

## Data Storage

All data is stored using **Browser Local Storage**:
- `cart`: Shopping cart items
- `inventory`: Product quantities
- `contactMessages`: Contact form submissions
- `orders`: Completed orders

**⚠️ Important**: Local storage is cleared when browser cache is cleared. For production, use a proper database.

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (iOS 11+)
- Mobile browsers: ✅ Fully responsive

## Security Notes

⚠️ **For Development Only**:
- Admin password is hardcoded (use proper authentication in production)
- Payment is demo-only (implement proper backend in production)
- All data is client-side (use database in production)

## Responsive Design

The site is fully responsive:
- Desktop: 4-column product grid
- Tablet (1024px): 3-column grid
- Mobile (768px): 2-column grid
- Small Mobile (480px): 1-column grid

## Contact Form Integration

Currently saves to browser storage. To send emails, integrate with:
- **EmailJS**: No backend required, client-side
- **Formspree**: Simple form backend
- **SendGrid**: Enterprise email service

## Support & Customization

For additional features or modifications:
1. Review the code comments in each JS file
2. Check CSS variables for easy styling changes
3. Modify product array to add/remove items
4. Update admin panel features as needed

## License

This website is custom-built for PW Aesthetics. Modify as needed for your business.

---

**Last Updated**: November 2024
