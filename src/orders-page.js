// ==========================================
// src/orders-page.js
// This runs ONLY on orders.html and displays detailed order information.
// ==========================================

(function () {
  document.addEventListener('DOMContentLoaded', () => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('fp_logged_in') === 'true';
    
    if (!isLoggedIn) {
      // Redirect to home if not logged in
      alert('Please login to view your orders.');
      window.location.href = 'index.html';
      return;
    }

    // Get the orders list container
    const ordersList = document.getElementById('ordersList');
    
    // Get orders from localStorage using the window.FPOrders module
    if (!window.FPOrders) {
      ordersList.innerHTML = '<p class="text-center text-gray-500">Error loading orders. Please refresh the page.</p>';
      return;
    }

    const orders = window.FPOrders.getOrders();

    if (orders.length === 0) {
      ordersList.innerHTML = `
        <div class="text-center py-16">
          <i class="fa-solid fa-inbox text-gray-300 text-5xl mb-4"></i>
          <h2 class="text-xl font-semibold text-gray-700 mb-2">No Orders Yet</h2>
          <p class="text-gray-500 mb-6">Start ordering from your favorite restaurants!</p>
          <a href="index.html" class="inline-block bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition-colors">
            Browse Restaurants
          </a>
        </div>
      `;
      return;
    }

    // Build HTML for each order with full details
    ordersList.innerHTML = orders
      .map(
        (order) => `
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
        
        <!-- ORDER HEADER -->
        <div class="bg-gradient-to-r from-pink-50 to-orange-50 p-4 md:p-6 border-b border-gray-100">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 class="text-lg font-bold text-gray-900">Order #${order.orderId}</h3>
              <p class="text-sm text-gray-500 mt-1">
                <i class="fa-solid fa-calendar mr-2"></i>
                ${new Date(order.date).toLocaleString()}
              </p>
            </div>
            <div class="flex items-center gap-4">
              <span class="inline-block px-3 py-1 rounded-full text-sm font-medium ${
                order.status === 'Placed'
                  ? 'bg-green-50 text-green-700'
                  : 'bg-blue-50 text-blue-700'
              }">
                <i class="fa-solid fa-check mr-1"></i>${order.status || 'Placed'}
              </span>
            </div>
          </div>
        </div>

        <!-- ORDER ITEMS -->
        <div class="p-4 md:p-6 border-b border-gray-100">
          <h4 class="font-semibold text-gray-900 mb-4">Items Ordered</h4>
          <div class="space-y-3">
            ${order.items
              .map(
                (item) => `
              <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div class="flex-1">
                  <p class="font-medium text-gray-800">${item.name}</p>
                  <p class="text-sm text-gray-500">Quantity: ${item.quantity}</p>
                </div>
                <p class="font-semibold text-gray-900">Rs. ${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- ORDER SUMMARY & DELIVERY INFO -->
        <div class="p-4 md:p-6 bg-gray-50">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <!-- PRICE BREAKDOWN -->
            <div>
              <h4 class="font-semibold text-gray-900 mb-3">Price Breakdown</h4>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rs. ${order.subtotal.toFixed(2)}</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span class="font-medium ${order.deliveryFee === 0 ? 'text-green-600' : ''}">${
                    order.deliveryFee === 0 ? 'Free' : 'Rs. ' + order.deliveryFee.toFixed(2)
                  }</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Service Fee</span>
                  <span>Rs. ${order.serviceFee.toFixed(2)}</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Container Charges</span>
                  <span>Rs. ${order.containerCharges.toFixed(2)}</span>
                </div>
                <div class="flex justify-between font-bold text-lg border-t border-gray-200 pt-2 mt-2 text-gray-900">
                  <span>Total</span>
                  <span class="text-pink-600">Rs. ${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <!-- DELIVERY INFO -->
            <div>
              <h4 class="font-semibold text-gray-900 mb-3">Delivery Details</h4>
              <div class="space-y-3">
                <div class="p-3 bg-white rounded-lg border border-gray-200">
                  <p class="text-xs text-gray-500 mb-1">Delivery Address</p>
                  <p class="text-gray-800 font-medium">${order.address}</p>
                </div>
                <div class="p-3 bg-white rounded-lg border border-gray-200">
                  <p class="text-xs text-gray-500 mb-1">Contact Number</p>
                  <p class="text-gray-800 font-medium">${order.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    `
      )
      .join('');
  });
})();
