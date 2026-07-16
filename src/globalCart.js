// ==========================================
// GLOBAL CART & AUTH MANAGER - globalCart.js
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Inject Cart Modal HTML (so you don't need to add it to every page)
    injectCartModal();

    // 2. Check login status
    const isLoggedIn = localStorage.getItem('fp_user_logged_in') === 'true';
    
    // 3. Update header cart icon state
    updateCartIconState(isLoggedIn);

    // 4. Update UI counts/prices on page load
    updateCartUI();

    // 5. Global event listener for ALL cart interactions
    document.addEventListener('click', function(e) {
        
        // A. Handle "+" Add to Cart Button
        const addBtn = e.target.closest('.add-to-cart-btn');
        if (addBtn) {
            e.preventDefault();
            if (!isLoggedIn) {
                alert("Please login to add items to cart!");
                // Optional: redirect to login
                // window.location.href = 'login.html';
                return;
            }
            handleAddToCart(addBtn);
            return;
        }

        // B. Handle Header Cart Icon Click
        const cartIcon = e.target.closest('#header-cart-icon');
        if (cartIcon) {
            e.preventDefault();
            if (!isLoggedIn) {
                alert("Please login to view your cart!");
                return;
            }
            openCartModal();
            return;
        }

        // C. Handle Close Cart Modal
        if (e.target.closest('.close-cart-modal') || e.target.classList.contains('cart-overlay')) {
            closeCartModal();
            return;
        }

        // D. Handle Checkout Button
        if (e.target.closest('#global-checkout-btn')) {
            window.location.href = 'checkout.html';
            return;
        }

        // E. Handle Remove Item in Cart Modal
        const removeBtn = e.target.closest('.remove-cart-item');
        if (removeBtn) {
            removeFromCart(removeBtn.dataset.id);
        }
    });
});

// ==========================================
// CART LOGIC FUNCTIONS
// ==========================================
function handleAddToCart(btn) {
    const id = btn.dataset.id?.trim();
    const name = btn.dataset.name?.trim();
    const price = parseFloat(btn.dataset.price);
    const image = btn.dataset.image || '';

    if (!id || !name || isNaN(price)) {
        console.error("Missing data attributes on + button!");
        return;
    }

    // Get existing cart or start fresh
    let cart = JSON.parse(localStorage.getItem('fp_cart')) || [];
    
    // Check if item already exists
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }

    // SAVE TO LOCAL STORAGE (This makes it persist across pages!)
    localStorage.setItem('fp_cart', JSON.stringify(cart));
    
    // Update UI everywhere
    updateCartUI();
    
    // Open cart popup automatically (like Foodpanda does)
    openCartModal();
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('fp_cart')) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('fp_cart', JSON.stringify(cart));
    updateCartUI();
    renderCartItems(); 
}

function clearCart() {
    localStorage.removeItem('fp_cart');
    updateCartUI();
}

// ==========================================
// UI UPDATE FUNCTIONS
// ==========================================
function updateCartIconState(isLoggedIn) {
    const cartIcon = document.getElementById('header-cart-icon');
    if (cartIcon) {
        if (!isLoggedIn) {
            cartIcon.classList.add('cart-disabled');
            cartIcon.style.opacity = '0.5';
            cartIcon.style.cursor = 'not-allowed';
            cartIcon.setAttribute('aria-disabled', 'true');
        } else {
            cartIcon.classList.remove('cart-disabled');
            cartIcon.style.opacity = '1';
            cartIcon.style.cursor = 'pointer';
            cartIcon.removeAttribute('aria-disabled');
        }
    }
}

function updateCartUI() {
    const cart = JSON.parse(localStorage.getItem('fp_cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update Header Count Badge (appears on ALL pages)
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.textContent = totalItems;
        countEl.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    // Update Cart Modal Prices
    const subtotalEl = document.getElementById('modal-subtotal');
    const totalEl = document.getElementById('modal-total');
    if (subtotalEl) subtotalEl.textContent = `Rs. ${subtotal}`;
    if (totalEl) totalEl.textContent = `Rs. ${subtotal}`;
}

// ==========================================
// CART MODAL (Auto-Injected)
// ==========================================
function injectCartModal() {
    // Don't inject twice
    if (document.getElementById('global-cart-modal')) return;

    const modalHTML = `
        <div id="global-cart-modal" class="cart-modal" style="display:none;">
            <div class="cart-overlay" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:9998;"></div>
            <div class="cart-sidebar" style="position:fixed; top:0; right:0; width:350px; max-width:90%; height:100%; background:white; z-index:9999; box-shadow:-2px 0 10px rgba(0,0,0,0.2); display:flex; flex-direction:column; transform:translateX(100%); transition:transform 0.3s ease;">
                <div style="padding:20px; border-bottom:1px solid #eee; display:flex; justify-content:space-between; align-items:center;">
                    <h3 style="margin:0; font-size:20px;">Your Cart</h3>
                    <button class="close-cart-modal" style="background:none; border:none; font-size:24px; cursor:pointer;">&times;</button>
                </div>
                <div id="cart-items-container" style="flex:1; overflow-y:auto; padding:20px;">
                    <!-- Items injected here -->
                </div>
                <div style="padding:20px; border-top:1px solid #eee; background:#f9f9f9;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                        <span>Subtotal:</span>
                        <span id="modal-subtotal">Rs. 0</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; font-weight:bold; margin-bottom:20px; font-size:18px;">
                        <span>Total:</span>
                        <span id="modal-total">Rs. 0</span>
                    </div>
                    <button id="global-checkout-btn" style="width:100%; padding:15px; background:#e23379; color:white; border:none; border-radius:8px; font-size:16px; font-weight:bold; cursor:pointer;">
                        Go to Checkout
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Trigger slide-in animation
    setTimeout(() => {
        const sidebar = document.querySelector('.cart-sidebar');
        if(sidebar) sidebar.style.transform = 'translateX(0)';
    }, 10);
}

function openCartModal() {
    const modal = document.getElementById('global-cart-modal');
    if (modal) {
        modal.style.display = 'block';
        renderCartItems();
        updateCartUI();
    }
}

function closeCartModal() {
    const modal = document.getElementById('global-cart-modal');
    if (modal) modal.style.display = 'none';
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    const cart = JSON.parse(localStorage.getItem('fp_cart')) || [];
    
    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:#888; margin-top:50px;">Your cart is empty. Start adding items!</p>`;
        return;
    }

    let html = '';
    cart.forEach(item => {
        html += `
            <div style="display:flex; gap:15px; margin-bottom:20px; padding-bottom:20px; border-bottom:1px solid #eee;">
                <img src="${item.image}" style="width:60px; height:60px; object-fit:cover; border-radius:8px;" onerror="this.src='https://via.placeholder.com/60'">
                <div style="flex:1;">
                    <h4 style="margin:0 0 5px 0; font-size:14px;">${item.name}</h4>
                    <p style="margin:0; color:#e23379; font-weight:bold;">Rs. ${item.price} x ${item.quantity}</p>
                </div>
                <button class="remove-cart-item" data-id="${item.id}" style="background:none; border:none; color:#888; cursor:pointer; font-size:18px;">&times;</button>
            </div>
        `;
    });
    container.innerHTML = html;
}

// ==========================================
// EXPORTED FUNCTIONS (for login/logout pages)
// ==========================================
window.fpCart = {
    enableCart: () => {
        localStorage.setItem('fp_user_logged_in', 'true');
        location.reload();
    },
    disableCart: () => {
        localStorage.removeItem('fp_user_logged_in');
        localStorage.removeItem('fp_cart'); // Optional: clear cart on logout
        location.reload();
    },
    getCart: () => JSON.parse(localStorage.getItem('fp_cart')) || [],
    clearCart: clearCart
};