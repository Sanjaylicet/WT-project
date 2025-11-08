document.addEventListener('DOMContentLoaded', () => {

    // --- Global Cart Logic ---
    // Try to get cart from localStorage, or set it to an empty array
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // --- Helper Functions ---
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function updateNavbarCartCount() {
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
        }
    }

    function addToCart(product) {
        // Check if product is already in cart
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            // If it is, just increase quantity
            existingItem.quantity++;
        } else {
            // If not, add it to cart with quantity 1
            product.quantity = 1;
            cart.push(product);
        }
        
        saveCart();
        updateNavbarCartCount();
    }

    // --- Page-Specific Logic ---

    // ----- INDEX PAGE LOGIC (Product Grid) -----
    const productGrid = document.querySelector('.product-grid');
    if (productGrid) {
        const addButtons = document.querySelectorAll('.btn-add-to-cart');
        
        addButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                // Find the parent product card
                const card = e.target.closest('.product-card');
                
                // Get the product data from data-* attributes
                const product = {
                    id: card.dataset.id,
                    name: card.dataset.name,
                    price: parseFloat(card.dataset.price),
                    image: card.dataset.image  // This now gets the image path
                };

                addToCart(product);

                // Visual feedback
                button.innerHTML = '<i class="fas fa-check"></i> Added';
                button.style.backgroundColor = '#0984e3';
                setTimeout(() => {
                    button.innerHTML = '<i class="fas fa-plus"></i> Add';
                    button.style.backgroundColor = 'var(--primary-color)';
                }, 1500);
            });
        });
    }

    // ----- CART PAGE LOGIC (cart.html) -----
    const cartItemsList = document.getElementById('cart-items-list');
    if (cartItemsList) {
        renderCart();
    }

    function renderCart() {
        cartItemsList.innerHTML = ''; // Clear the list first
        let subtotal = 0;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p>Your cart is empty. <a href="index.html">Start shopping!</a></p>';
        } else {
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;

                // Create the HTML for the cart item
                const cartItemElement = document.createElement('div');
                cartItemElement.classList.add('cart-item');
                
                // --- THIS HTML IS FULLY UPDATED (IMAGES + RUPEES) ---
                cartItemElement.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h3>${item.name}</h3>
                        <p>₹${item.price.toFixed(2)}</p>
                    </div>
                    <div class="cart-item-quantity">
                        <input type="number" value="${item.quantity}" min="1" data-id="${item.id}" class="quantity-input">
                    </div>
                    <p class="cart-item-total">₹${itemTotal.toFixed(2)}</p>
                    <button class="btn-remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                `;
                cartItemsList.appendChild(cartItemElement);
            });
        }

        // --- UPDATED SUMMARY (RUPEES) ---
        const deliveryFee = 50; 
        const subtotalElement = document.getElementById('summary-subtotal');
        const totalElement = document.getElementById('summary-total');

        subtotalElement.textContent = `₹${subtotal.toFixed(2)}`;
        
        // Handle the case for an empty cart
        if (subtotal === 0) {
             totalElement.textContent = `₹0.00`;
        } else {
             totalElement.textContent = `₹${(subtotal + deliveryFee).toFixed(2)}`;
        }

        // Add event listeners for new buttons
        addCartPageEventListeners();
    }

    function addCartPageEventListeners() {
        // Remove item buttons
        document.querySelectorAll('.btn-remove-item').forEach(button => {
            button.addEventListener('click', (e) => {
                const idToRemove = e.currentTarget.dataset.id;
                cart = cart.filter(item => item.id !== idToRemove);
                saveCart();
                renderCart(); // Re-render the cart
                updateNavbarCartCount(); // Update navbar count
            });
        });

        // Quantity change inputs
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const idToUpdate = e.target.dataset.id;
                const newQuantity = parseInt(e.target.value);
                const item = cart.find(item => item.id === idToUpdate);

                if (item && newQuantity > 0) {
                    item.quantity = newQuantity;
                } else if (item && newQuantity <= 0) {
                    // If quantity is 0 or less, remove item
                    cart = cart.filter(item => item.id !== idToUpdate);
                }
                
                saveCart();
                renderCart();
                updateNavbarCartCount();
            });
        });
    }

    // --- Initial Load ---
    // Update the cart count in the navbar as soon as the page loads
    updateNavbarCartCount();
});