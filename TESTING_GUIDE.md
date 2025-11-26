# Testing & Troubleshooting Guide

## 🧪 Testing Checklist

Complete these tests to ensure everything works:

### Home Page Tests
- [ ] Open `index.html` in browser
- [ ] Scroll down and see banner move slower than content (parallax)
- [ ] See welcome message fade out as you scroll
- [ ] Click "SHOP NOW" button → goes to shop page
- [ ] See featured products section
- [ ] Logo is visible and clickable
- [ ] Navigation bar is sticky at top

### Shop Page Tests
- [ ] Shop page displays 8 products in 4 columns
- [ ] All product images load (currently SVG placeholders)
- [ ] Product names are uppercase
- [ ] Prices display correctly ($X.XX format)
- [ ] Quantity buttons (+/-) work
- [ ] Can increase quantity up to stock limit
- [ ] Can't decrease below 1
- [ ] "ADD TO CART" buttons work
- [ ] Cart counter updates in top-right
- [ ] Phone case has "CUSTOMIZE" button (teal/blue)
- [ ] Other products have "ADD TO CART" button (brown)

### Phone Case Customization Tests
- [ ] Click "CUSTOMIZE" on phone case product
- [ ] Modal opens with overlay
- [ ] Modal shows 3 sections: Design, Model, Quantity
- [ ] Can see all 6 designs
- [ ] Can see all 6 phone models
- [ ] Clicking design highlights it (teal border)
- [ ] Clicking model highlights it (teal border)
- [ ] Quantity +/- buttons work
- [ ] Price shows $19.99
- [ ] Can add to cart
- [ ] Modal closes after adding
- [ ] Close button (X) works
- [ ] Clicking outside modal closes it

### Shopping Cart Tests
- [ ] Click "CART" in navigation
- [ ] Sidebar opens from right
- [ ] Overlay appears behind sidebar
- [ ] Can see all items added
- [ ] Shows product name, price, quantity
- [ ] Shows customization details for phone case
- [ ] "Remove" button works
- [ ] Cart updates when items removed
- [ ] Subtotal calculates correctly
- [ ] Tax shows 10% of subtotal
- [ ] Total is subtotal + tax
- [ ] "PROCEED TO CHECKOUT" button works
- [ ] Close button (X) works
- [ ] Clicking overlay closes cart

### Checkout Page Tests
- [ ] Fill in First Name
- [ ] Fill in Last Name
- [ ] Fill in Address
- [ ] Fill in City
- [ ] Fill in State
- [ ] Fill in ZIP
- [ ] Fill in Country
- [ ] Card element appears below "Payment Information"
- [ ] Can click on card element
- [ ] Order summary shows all items
- [ ] Prices calculate correctly
- [ ] Total matches cart total
- [ ] Submit button is enabled
- [ ] Click "COMPLETE PURCHASE"
- [ ] Demo payment processes (after 2 seconds)
- [ ] Success message appears
- [ ] Order ID is displayed
- [ ] Redirects to home page
- [ ] Cart is cleared (cart count = 0)

### Contact Page Tests
- [ ] Navigate to Contact page
- [ ] Contact form visible
- [ ] Fill in Name field
- [ ] Fill in Email field
- [ ] Select Service Type
- [ ] Fill in Message
- [ ] Submit button works
- [ ] Success message appears
- [ ] Form clears after submission
- [ ] Contact information displays correctly
- [ ] Email link is clickable

### Admin Panel Tests
- [ ] Navigate to `admin/index.html`
- [ ] Password prompt appears
- [ ] Wrong password rejected
- [ ] Correct password (admin123) accepted
- [ ] Dashboard loads
- [ ] Can see Inventory, Orders, Messages, Products tabs

### Admin Inventory Tab
- [ ] All 8 products listed
- [ ] Shows product name
- [ ] Shows current price
- [ ] Shows current stock
- [ ] Can enter new quantity
- [ ] "UPDATE" button works
- [ ] Stock number updates immediately
- [ ] Changes persist (refresh page, still there)

### Admin Orders Tab
- [ ] After completing purchase, order appears here
- [ ] Shows order ID
- [ ] Shows status (COMPLETED)
- [ ] Shows customer name and email
- [ ] Shows shipping address
- [ ] Shows all items purchased
- [ ] Shows quantities and prices
- [ ] Shows total calculation
- [ ] Shows order date/time

### Admin Messages Tab
- [ ] After submitting contact form, message appears here
- [ ] Shows sender name
- [ ] Shows sender email
- [ ] Shows service type
- [ ] Shows full message text
- [ ] Shows timestamp
- [ ] Email address is clickable

### Admin Products Tab
- [ ] All products listed
- [ ] Shows product name
- [ ] Shows price
- [ ] Shows stock
- [ ] Shows customizable flag
- [ ] "+ ADD NEW PRODUCT" button visible
- [ ] Can click to open modal
- [ ] Fill in product details
- [ ] Submit adds new product
- [ ] New product appears in list

### Responsive Design Tests
**Desktop (1400px+)**
- [ ] 4-column product grid
- [ ] Navigation shows all items
- [ ] Cart sidebar opens from right

**Tablet (768px)**
- [ ] 2-3 column grid
- [ ] Navigation adapts
- [ ] All features still work

**Mobile (480px)**
- [ ] 1 column grid
- [ ] Hamburger menu appears
- [ ] Navigation items work
- [ ] Cart opens full width
- [ ] Forms are readable
- [ ] Buttons are touch-friendly (44px+)

### Browser Compatibility
- [ ] Chrome/Edge - All features
- [ ] Firefox - All features
- [ ] Safari - All features
- [ ] Mobile Safari - Responsive
- [ ] Android Chrome - Responsive

### Performance Tests
- [ ] Page loads quickly (< 2 seconds)
- [ ] Animations are smooth
- [ ] No console errors (F12)
- [ ] No broken images
- [ ] Font loads correctly

---

## 🐛 Troubleshooting Guide

### Issue: Cart shows 0 items but I added products

**Solution:**
1. Check if localStorage is enabled in browser
2. Go to DevTools (F12) → Application → Local Storage
3. Look for "cart" entry
4. Try refreshing the page
5. Try a different browser

### Issue: Images aren't showing

**Solution:**
- **Product images**: Currently use placeholder SVGs. To add real images:
  1. Edit `js/products.js`
  2. Change the `image` field to a real image URL
  3. Example: `image: "https://example.com/product.jpg"`

- **Logo not showing**: Make sure `PW.png` is in the root folder

- **Font not loading**: Check `fonts/ProtestRiot-Regular.ttf` exists

### Issue: Phone case customization modal won't open

**Solution:**
1. Check browser console (F12)
2. Try refreshing page
3. Try clearing browser cache
4. Make sure both design AND model are selected before clicking "ADD TO CART"

### Issue: Payment doesn't work

**Solution:**
- **Demo mode**: Uses test data, shows success after 2 seconds
- **For real Stripe**: Update your publishable key in `js/checkout.js`
- **Test card**: Use `4242 4242 4242 4242` with any future expiry

### Issue: Admin panel won't accept password

**Solution:**
1. Make sure you're accessing `/admin/index.html` (not just index.html)
2. Default password is: `admin123`
3. To change password:
   - Edit `js/admin.js`
   - Find line 13: `if (password === 'admin123')`
   - Change to your password
   - Example: `if (password === 'mypassword123')`

### Issue: Items aren't saved in cart

**Solution:**
1. Make sure localStorage is enabled
2. Check DevTools → Application → Local Storage
3. Clear browser cache
4. Try adding items again
5. Refresh page to verify persistence

### Issue: Responsive design doesn't work on mobile

**Solution:**
1. Make sure viewport meta tag is in HTML: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
2. Clear browser cache
3. Try different mobile browser
4. Try rotating device

### Issue: Colors look wrong

**Solution:**
1. Check if custom font loaded (look at text)
2. Try updating CSS colors in `css/styles.css`
3. Clear browser cache (Ctrl+Shift+Delete)
4. Try different browser

### Issue: Hamburger menu doesn't work on mobile

**Solution:**
1. Check viewport meta tag exists
2. Clear browser cache
3. Hard refresh (Ctrl+F5)
4. Try different mobile browser

### Issue: Form won't submit

**Solution:**
1. Make sure all required fields (*) are filled
2. Check email is valid format
3. Check browser console for errors (F12)
4. Try submitting again
5. Try different browser

### Issue: Cart total is wrong

**Solution:**
1. Tax is automatically 10% of subtotal
2. Total should be: Subtotal + Tax
3. Check quantities in cart
4. Try refreshing page
5. Clear cart and add items again

---

## 🔍 How to Check for Errors

### In Browser Console
1. Press **F12** to open DevTools
2. Click **Console** tab
3. Look for red error messages
4. Take a screenshot of any errors
5. Check the line numbers to identify issues

### Common Error Messages

**"Cannot read property of undefined"**
- Check HTML file references correct JS files
- Check all script src paths are correct

**"Stripe is not defined"**
- Stripe script not loaded
- Check internet connection
- Update Stripe key

**"LocalStorage is full"**
- Browser cache full
- Clear data and try again

**"Cannot find element"**
- Check HTML element IDs match JS references
- Verify HTML file is updated

---

## 📊 Data Verification

### Check Cart Data
```javascript
// In browser console, type:
JSON.parse(localStorage.getItem('cart'))

// Should show array of items:
[
  {
    id: 1,
    name: "Product Name",
    price: 9.99,
    cartQuantity: 2
  }
]
```

### Check Inventory Data
```javascript
JSON.parse(localStorage.getItem('inventory'))

// Should show object:
{
  "1": 50,
  "2": 100,
  "3": 30
}
```

### Check Orders Data
```javascript
JSON.parse(localStorage.getItem('orders'))

// Should show array of order objects
```

### Check Contact Messages
```javascript
JSON.parse(localStorage.getItem('contactMessages'))

// Should show array of message objects
```

---

## 🚀 Performance Testing

### Check Load Speed
1. Open DevTools (F12)
2. Go to Network tab
3. Refresh page
4. Check load time
5. Should be < 2 seconds for all files

### Check for Broken Resources
1. In Network tab, look for red X marks
2. Any red items failed to load
3. Right-click → Copy → Copy link address
4. Check if file exists or URL is correct

### Monitor Memory Usage
1. Open DevTools
2. Go to Memory tab
3. Take heap snapshot
4. Look for memory leaks
5. Refresh page and check again

---

## ✅ Pre-Launch Checklist

Before sharing your website:

- [ ] All pages tested
- [ ] All buttons work
- [ ] Cart functionality verified
- [ ] Checkout process complete
- [ ] Admin panel accessible
- [ ] Mobile responsive verified
- [ ] No console errors
- [ ] Images load correctly
- [ ] Font displays properly
- [ ] Data persists after refresh
- [ ] Contact form saves messages
- [ ] Orders save correctly
- [ ] Admin inventory updates work
- [ ] All links working
- [ ] No broken images
- [ ] Colors match design
- [ ] Text is readable
- [ ] Animations are smooth

---

## 📱 Mobile Testing Devices

Test on:
- [ ] iPhone 6/7/8 (375px width)
- [ ] iPhone X/11 (375px width)
- [ ] iPhone 12+ (390px width)
- [ ] iPad (768px width)
- [ ] Android phone (360-412px width)
- [ ] Android tablet (800px+ width)

---

## 🎯 Quick Test Scenario

**Complete User Journey Test** (15 minutes):

1. Start on home page
2. Scroll down (see parallax)
3. Click SHOP NOW
4. Add regular product to cart
5. Click customize on phone case
6. Select design and model
7. Add phone case to cart
8. Open cart and review
9. Click checkout
10. Fill all form fields
11. Complete purchase
12. See confirmation
13. Visit admin panel
14. Check order appears
15. Update inventory
16. Verify changes saved

**If all 16 steps work → Your website is ready!**

---

## 💡 Advanced Testing

### Test with Different Stripe Keys
1. Update `js/checkout.js` line 11
2. Test with test key
3. Verify test cards work
4. Switch to live key when ready

### Test with Real Images
1. Add image URLs to products
2. Verify images display
3. Check for broken links

### Test with Database
1. Connect to backend API
2. Verify data syncing
3. Check for conflicts

---

## 📞 Getting Help

If you encounter issues:

1. **Check console errors** (F12)
2. **Verify file structure** - All files in right folders
3. **Check file references** - HTML has correct script/style paths
4. **Clear cache** - Hard refresh (Ctrl+Shift+Delete)
5. **Try different browser** - Isolate browser-specific issues
6. **Check file contents** - Make sure files weren't corrupted

---

## ✨ You're Ready to Test!

Start with the testing checklist above and work through each item. If anything fails, use the troubleshooting guide to fix it.

Your website should work perfectly out of the box! 🎉
