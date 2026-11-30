# Bakers Bites Frontend Project

This project uses only HTML5, CSS3 and Vanilla JavaScript.

## Project structure

- `index.html` - home page
- `about.html` - about page
- `cakes.html` - cake catalogue
- `bakery-items.html` - bakery catalogue
- `products.html` - complete product catalogue
- `product-details.html` - product detail template (selected by the `?id=` URL parameter)
- `cart.html` - shopping cart
- `contact.html` - contact form and contact information
- `css/style.css` - all visual styling and responsive layouts
- `js/script.js` - interactivity such as navigation, slider, filters, cart, form validation and countdown
- `images/` - supplied bakery photos used in the hero slider

## Before running

1. Keep the folder structure unchanged.
2. Add your original `logo.png` file to the project root. The uploaded source code referenced this file, but it was not among the supplied files.
3. Open `index.html` in a browser. For best results, use a local development server such as VS Code Live Server.
4. Before WhatsApp checkout/contact can work, replace the placeholder `923XXXXXXXXX` near the top of `js/script.js` with your real business WhatsApp number (country code, without `+` or spaces).

## Code organization

The page layout, navigation, hero slides, footer, headings, content sections, product cards and catalogue cards are written directly in their HTML files. CSS is used for presentation only. JavaScript handles interactions and state-based content, such as the cart contents and the product selected on the product-details page.
