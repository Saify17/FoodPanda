// ==========================================
// src/orders.js — ORDER PLACEMENT + ORDER HISTORY
// Link this on every page that has the header (same as cart.js/form.js):
//     <script src="src/form.js"></script>
//     <script src="src/cart.js"></script>
//     <script src="src/orders.js"></script>
//
// Storage key:
//   'fp_orders' -> JSON array of past orders, newest first
//
// What this file does:
//   1. Saves a placed order to localStorage ('fp_orders').
//   2. Shows an "Order Placed!" popup with the order id, items and total
//      (used by checkout.html instead of opening WhatsApp).
//   3. Injects a "My Orders" popup that lists every saved order.
//   4. Automatically wires up ANY button in the header dropdown whose text
//      is "Orders" — that's the desktop button form.js already builds, and
//      the mobile one added below — so no extra JS is needed per page.
// ==========================================

(function () {
  const ORDERS_KEY = 'fp_orders';

  // ------------------------------------------
  // 1. STORAGE HELPERS
  // ------------------------------------------
  function getOrders() {
    try {
      return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order); // newest order first
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    return order;
  }

  function generateOrderId() {
    return 'FP' + Date.now().toString().slice(-8) + Math.floor(100 + Math.random() * 900);
  }

  // ------------------------------------------
  // 2. "ORDER PLACED!" CONFIRMATION POPUP
  // ------------------------------------------
  function injectConfirmModal() {
    if (document.getElementById('orderConfirmModal')) return;
    const html = `
      <div id="orderConfirmModal" class="fixed inset-0 z-[10000] hidden items-center justify-center bg-black/50 p-4">
        <div class="bg-white rounded-2xl max-w-md w-full p-6 text-center shadow-xl">
          <div class="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
            <i class="fa-solid fa-check text-green-600 text-3xl"></i>
          </div>
          <h2 class="text-xl font-bold mb-1">Order Placed!</h2>
          <p class="text-sm text-gray-500 mb-4">Order <span id="ocOrderId" class="font-semibold text-gray-700"></span></p>
          <div id="ocItemsList" class="text-left max-h-40 overflow-y-auto border-t border-b border-gray-100 py-3 mb-3 space-y-1 text-sm"></div>
          <div class="flex justify-between text-sm text-gray-600 mb-1">
            <span>Delivering to</span>
            <span id="ocAddress" class="text-right max-w-[60%] truncate"></span>
          </div>
          <div class="flex justify-between font-bold text-lg mb-4">
            <span>Total Paid</span>
            <span id="ocTotal" class="text-pink-600"></span>
          </div>
          <div class="flex gap-2">
            <button id="ocViewOrders" class="flex-1 border border-gray-300 rounded-lg py-2 text-sm font-medium hover:bg-gray-50">View Orders</button>
            <button id="ocContinue" class="flex-1 bg-pink-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-pink-700">Continue Shopping</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    document.getElementById('ocContinue').addEventListener('click', () => {
      window.location.href = 'index.html';
    });
    document.getElementById('ocViewOrders').addEventListener('click', () => {
      hideConfirmModal();
      openOrdersModal();
    });
  }

  function hideConfirmModal() {
    const modal = document.getElementById('orderConfirmModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  function showOrderConfirmation(order) {
    injectConfirmModal();
    document.getElementById('ocOrderId').textContent = '#' + order.orderId;
    document.getElementById('ocItemsList').innerHTML = order.items
      .map(
        (i) => `
        <div class="flex justify-between">
          <span>${i.name} x${i.quantity}</span>
          <span>Rs. ${(i.price * i.quantity).toFixed(2)}</span>
        </div>`
      )
      .join('');
    document.getElementById('ocAddress').textContent = order.address;
    document.getElementById('ocTotal').textContent = 'Rs. ' + order.total.toFixed(2);

    const modal = document.getElementById('orderConfirmModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  // ------------------------------------------
  // 3. "MY ORDERS" POPUP (opened from the header's Orders button)
  // ------------------------------------------
  function injectOrdersModal() {
    if (document.getElementById('myOrdersModal')) return;
    const html = `
      <div id="myOrdersModal" class="fixed inset-0 z-[10000] hidden items-center justify-center bg-black/50 p-4">
        <div class="bg-white rounded-2xl max-w-lg w-full max-h-[80vh] flex flex-col shadow-xl">
          <div class="flex items-center justify-between p-4 border-b border-gray-100">
            <h2 class="font-bold text-lg">My Orders</h2>
            <button id="moCloseBtn" class="text-2xl text-gray-400 hover:text-gray-700">&times;</button>
          </div>
          <div id="moList" class="flex-1 overflow-y-auto p-4 space-y-3"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    document.getElementById('moCloseBtn').addEventListener('click', closeOrdersModal);
    document.getElementById('myOrdersModal').addEventListener('click', (e) => {
      if (e.target.id === 'myOrdersModal') closeOrdersModal();
    });
  }

  function closeOrdersModal() {
    const modal = document.getElementById('myOrdersModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  function renderOrdersList() {
    const orders = getOrders();
    const list = document.getElementById('moList');
    if (!list) return;

    if (orders.length === 0) {
      list.innerHTML = `<p class="text-center text-gray-400 py-10">You haven't placed any orders yet.</p>`;
      return;
    }

    list.innerHTML = orders
      .map(
        (o) => `
      <div class="border border-gray-100 rounded-xl p-3 cursor-pointer hover:bg-gray-50 hover:shadow-md transition-all order-card" data-order-id="${o.orderId}">
        <div class="flex justify-between items-center mb-1">
          <span class="font-semibold text-sm">#${o.orderId}</span>
          <span class="text-xs text-gray-400">${new Date(o.date).toLocaleString()}</span>
        </div>
        <p class="text-xs text-gray-500 mb-2 line-clamp-2">${o.items.map((i) => i.name + ' x' + i.quantity).join(', ')}</p>
        <div class="flex justify-between items-center">
          <span class="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-600 font-medium">${o.status || 'Placed'}</span>
          <span class="font-bold text-pink-600 text-sm">Rs. ${o.total.toFixed(2)}</span>
        </div>
        <p class="text-xs text-pink-500 mt-2 font-medium">View Details →</p>
      </div>
    `
      )
      .join('');

    // NEW: Add click listeners to all order cards
    list.querySelectorAll('.order-card').forEach((card) => {
      card.addEventListener('click', () => {
        const orderId = card.getAttribute('data-order-id');
        // When an order card is clicked, navigate to orders.html with
        // the order ID as a URL parameter (like orders.html?orderId=FP12345)
        window.location.href = `orders.html?orderId=${orderId}`;
      });
    });
  }

  function openOrdersModal() {
    // Instead of showing a popup on the current page, navigate to the
    // dedicated orders.html page which shows full order details with all
    // items, pricing breakdown, delivery info, etc.
    window.location.href = 'orders.html';
  }

  // ------------------------------------------
  // 4. AUTO-WIRE ANY "Orders" BUTTON IN THE HEADER DROPDOWNS
  //    (desktop button already exists via form.js; mobile one is added
  //    by the small form.js edit described alongside this file)
  // ------------------------------------------
  function wireHeaderButtons() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('#desktopProfileDropdown button');
      if (btn && btn.textContent.trim() === 'Orders') {
        openOrdersModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', wireHeaderButtons);

  // ------------------------------------------
  // 5. PUBLIC API (used by checkout.html)
  // ------------------------------------------
  window.FPOrders = {
    getOrders,
    saveOrder,
    generateOrderId,
    showOrderConfirmation,
    openOrdersModal,
  };
})();
