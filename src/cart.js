// ==========================================
// src/cart.js — SINGLE SHARED CART MODULE
// Include this on every page (after productsDb.js / form.js if present).
//
// Storage keys used (must match form.js):
//   'fp_logged_in'  -> 'true' / not set   (set by form.js on login)
//   'fp_cart'       -> JSON array of cart items (the ONE cart, shared by every page)
//
// Some pages (index3.html, index4.html, product-detail.html) already have their
// OWN inline cart sidebar built into the page (#staticCartContent/#dynamicCartContent
// or #cartSidebar). On those pages this file does NOT show the floating slide-in
// panel — it just keeps localStorage + the header badge in sync and fires a
// 'fp-cart-updated' event so that page's own render function can redraw its
// existing sidebar. On pages with no inline sidebar (index.html, index2.html,
// checkout.html) it falls back to the floating slide-in panel.
// ==========================================

(function () {

  const CART_KEY = 'fp_cart';
  const LOGIN_KEY = 'fp_logged_in';

  // ------------------------------------------
  // 1. CORE STATE HELPERS (localStorage <-> memory)
  // ------------------------------------------
  function isLoggedIn() {
    return localStorage.getItem(LOGIN_KEY) === 'true';
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function broadcastUpdate() {
    updateHeaderBadge();
    renderCartItems(); // no-op if the floating panel was never injected on this page
    window.dispatchEvent(new CustomEvent('fp-cart-updated', { detail: { cart: getCart() } }));
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    broadcastUpdate();
  }

  function addItem({ id, name, price, image, oldPrice }) {
    if (!id || !name || isNaN(price)) {
      console.error('cart.js: missing/invalid item data', { id, name, price });
      return;
    }
    const cart = getCart();
    const existingIndex = cart.findIndex((i) => i.id === id);
    if (existingIndex !== -1) {
      // Bump quantity, then move this item to the top of the list so the
      // thing you just clicked is the one you see first in the sidebar.
      const existing = cart[existingIndex];
      existing.quantity += 1;
      cart.splice(existingIndex, 1);
      cart.unshift(existing);
    } else {
      cart.unshift({
        id,
        name,
        price: Number(price),
        image: image || '',
        oldPrice: Number(oldPrice || 0),
        quantity: 1,
      });
    }
    saveCart(cart);
  }

  function updateQuantity(id, delta) {
    let cart = getCart();
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter((i) => i.id !== id);
    }
    saveCart(cart);
  }

  function removeItem(id) {
    const cart = getCart().filter((i) => i.id !== id);
    saveCart(cart);
  }

  function clearCart() {
    localStorage.removeItem(CART_KEY);
    broadcastUpdate();
  }

  function getTotalItems() {
    return getCart().reduce((sum, i) => sum + i.quantity, 0);
  }

  function getSubtotal() {
    return getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  // ------------------------------------------
  // 2. DOES THIS PAGE ALREADY HAVE ITS OWN INLINE CART SIDEBAR?
  // ------------------------------------------
  function hasInlineCart() {
    const hasStaticDynamicPair =
      document.getElementById('staticCartContent') && document.getElementById('dynamicCartContent');
    const hasCartSidebar = document.getElementById('cartSidebar');
    return !!(hasStaticDynamicPair || hasCartSidebar);
  }

  // ------------------------------------------
  // 3. HEADER ICON (enable/disable + badge count)
  // Put class="js-cart-trigger" on EVERY header bag icon wrapper (desktop + mobile)
  // Put class="js-cart-badge"   on a small span inside each of those wrappers
  // ------------------------------------------
  function updateHeaderBadge() {
    const loggedIn = isLoggedIn();
    const totalItems = getTotalItems();

    document.querySelectorAll('.js-cart-trigger').forEach((el) => {
      if (loggedIn) {
        el.classList.remove('cursor-not-allowed', 'opacity-50');
        el.classList.add('cursor-pointer');
        el.setAttribute('aria-disabled', 'false');
      } else {
        el.classList.add('cursor-not-allowed', 'opacity-50');
        el.classList.remove('cursor-pointer');
        el.setAttribute('aria-disabled', 'true');
      }
    });

    document.querySelectorAll('.js-cart-badge').forEach((badge) => {
      if (loggedIn && totalItems > 0) {
        badge.textContent = totalItems;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    });

    // Optional mobile sticky "Go to Cart" bar used on index4.html / product-detail.html
    const mobileCount = document.getElementById('mobileCartCount');
    if (mobileCount) mobileCount.textContent = totalItems;
  }

  // ------------------------------------------
  // 4. FLOATING CART SIDEBAR — only used on pages with NO inline cart sidebar
  // ------------------------------------------
  function injectCartModal() {
    if (hasInlineCart()) return; // this page already has its own real cart UI
    if (document.getElementById('global-cart-modal')) return;

    const modalHTML = `
      <div id="global-cart-modal" class="fixed inset-0 z-[9999] hidden">
        <div class="cart-overlay absolute inset-0 bg-black/50"></div>
        <div class="absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl flex flex-col translate-x-full transition-transform duration-300" id="cartSidebarPanel">
          <div class="flex items-center justify-between p-4 border-b border-gray-100">
            <h3 class="font-bold text-lg">Your Cart</h3>
            <button class="close-cart-modal text-2xl text-gray-500 hover:text-gray-800">&times;</button>
          </div>
          <div id="cart-items-container" class="flex-1 overflow-y-auto p-4"></div>
          <div class="border-t border-gray-100 p-4 bg-gray-50">
            <div class="flex justify-between mb-1 text-sm">
              <span>Subtotal</span>
              <span id="modal-subtotal">Rs. 0</span>
            </div>
            <div class="flex justify-between mb-4 font-bold">
              <span>Total</span>
              <span id="modal-total">Rs. 0</span>
            </div>
            <button id="global-checkout-btn" class="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded-lg">
              Go to Checkout
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  function openCartModal() {
    if (hasInlineCart()) return; // nothing to open — the sidebar on this page is already live/visible
    const modal = document.getElementById('global-cart-modal');
    const panel = document.getElementById('cartSidebarPanel');
    if (!modal) return;
    modal.classList.remove('hidden');
    renderCartItems();
    requestAnimationFrame(() => panel.classList.remove('translate-x-full'));
  }

  function closeCartModal() {
    const modal = document.getElementById('global-cart-modal');
    const panel = document.getElementById('cartSidebarPanel');
    if (!modal) return;
    panel.classList.add('translate-x-full');
    setTimeout(() => modal.classList.add('hidden'), 300);
  }

  function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('modal-subtotal');
    const totalEl = document.getElementById('modal-total');
    if (!container) return; // modal not injected on this page (inline-cart page, or not opened yet)

    const cart = getCart();

    if (cart.length === 0) {
      container.innerHTML = `<p class="text-center text-gray-400 mt-10">Your cart is empty.</p>`;
    } else {
      container.innerHTML = cart
        .map(
          (item) => `
        <div class="flex gap-3 items-center border-b border-gray-100 pb-3 mb-3">
          <img src="${item.image}" class="w-14 h-14 object-cover rounded-lg bg-gray-50" onerror="this.src='https://via.placeholder.com/60'">
          <div class="flex-1">
            <p class="text-sm font-medium text-gray-800 line-clamp-2">${item.name}</p>
            <p class="text-pink-600 font-bold text-sm">Rs. ${(item.price * item.quantity).toFixed(2)}</p>
            <div class="flex items-center border border-gray-200 rounded-full w-24 mt-1 justify-between px-1 py-0.5">
              <button class="dec-qty w-6 h-6 hover:bg-gray-100 rounded-full" data-id="${item.id}">-</button>
              <span class="text-sm font-semibold">${item.quantity}</span>
              <button class="inc-qty w-6 h-6 hover:bg-gray-100 rounded-full" data-id="${item.id}">+</button>
            </div>
          </div>
          <button class="remove-cart-item text-gray-400 hover:text-pink-600 text-lg" data-id="${item.id}">&times;</button>
        </div>
      `
        )
        .join('');
    }

    const subtotal = getSubtotal();
    if (subtotalEl) subtotalEl.textContent = `Rs. ${subtotal.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `Rs. ${subtotal.toFixed(2)}`;
  }

  // ------------------------------------------
  // 5. IF THIS PAGE HAS AN INLINE SIDEBAR, GENTLY SCROLL/HIGHLIGHT IT
  //    instead of opening a floating panel on top of it.
  // ------------------------------------------
  function focusInlineCart() {
    const target = document.getElementById('cartSidebar') || document.getElementById('dynamicCartContent') || document.getElementById('staticCartContent');
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.add('ring-2', 'ring-pink-300');
    setTimeout(() => target.classList.remove('ring-2', 'ring-pink-300'), 900);
  }

  // ------------------------------------------
  // 6. GLOBAL CLICK DELEGATION (works on every page, no per-page wiring needed)
  // ------------------------------------------
  function attachGlobalListeners() {
    document.addEventListener('click', (e) => {
      // Add to cart (+ button) — expects data-id / data-name / data-price / data-image
      const addBtn = e.target.closest('.add-to-cart-btn');
      if (addBtn) {
        e.preventDefault();
        if (!isLoggedIn()) {
          alert('Please login to add items to your cart!');
          return;
        }
        addItem({
          id: addBtn.dataset.id?.trim(),
          name: addBtn.dataset.name?.trim(),
          price: parseFloat(addBtn.dataset.price),
          image: addBtn.dataset.image,
          oldPrice: addBtn.dataset.oldPrice,
        });
        // No auto-scroll here: on inline-cart pages the sidebar is already
        // visible, so scrolling to it on every single click just causes a
        // jumpy re-scroll. Only jump to it when the user explicitly asks
        // (clicking the header cart icon) — see the js-cart-trigger handler below.
        if (!hasInlineCart()) {
          openCartModal();
        }
        return;
      }

      // Header cart icon
      const trigger = e.target.closest('.js-cart-trigger');
      if (trigger) {
        e.preventDefault();
        if (!isLoggedIn()) {
          alert('Please login to view your cart!');
          return;
        }
        if (hasInlineCart()) {
          focusInlineCart();
        } else {
          openCartModal();
        }
        return;
      }

      // Close modal (X button or dark overlay)
      if (e.target.closest('.close-cart-modal') || e.target.closest('.cart-overlay')) {
        closeCartModal();
        return;
      }

      // Quantity + / - (only fires for buttons inside the floating panel;
      // inline-cart pages wire their own +/- buttons to window.FPCart directly)
      const incBtn = e.target.closest('#global-cart-modal .inc-qty');
      if (incBtn) {
        updateQuantity(incBtn.dataset.id, 1);
        return;
      }
      const decBtn = e.target.closest('#global-cart-modal .dec-qty');
      if (decBtn) {
        updateQuantity(decBtn.dataset.id, -1);
        return;
      }
      const removeBtn = e.target.closest('#global-cart-modal .remove-cart-item');
      if (removeBtn) {
        removeItem(removeBtn.dataset.id);
        return;
      }

      // Checkout button inside the floating sidebar
      if (e.target.closest('#global-checkout-btn')) {
        window.location.href = 'checkout.html';
        return;
      }
    });

    // Keep every open tab/page in sync if the cart or login state changes elsewhere
    window.addEventListener('storage', (e) => {
      if (e.key === CART_KEY || e.key === LOGIN_KEY) {
        broadcastUpdate();
      }
    });
  }

  // ------------------------------------------
  // 7. INIT
  // ------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    injectCartModal();
    updateHeaderBadge();
    renderCartItems();
    attachGlobalListeners();
  });

  // ------------------------------------------
  // 8. PUBLIC API (used by checkout.html, index3/index4/product-detail's own
  //    inline sidebar render functions, etc.)
  // ------------------------------------------
  window.FPCart = {
    getCart,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    getTotalItems,
    getSubtotal,
    isLoggedIn,
    openCartModal,
    closeCartModal,
  };
})();