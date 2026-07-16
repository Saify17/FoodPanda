// src/productDetail.js
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. READ THE URL ADDRESS BAR
    // If the browser address bar says: product-detail.html?id=coffee-1
    // This line reads everything after the "?" symbol.
    const urlParams = new URLSearchParams(window.location.search);
    
    // This line extracts the exact value attached to "id" (which will be "coffee-1")
    const productId = urlParams.get("id"); 

    
    // 2. THE AUTOMATIC SEARCH (This is why you don't need to change anything for 50+ items!)
    // This looks inside productsDB array from products.js.
    // It loops through your database dynamically. 
    // - Is item 1 ID equal to "coffee-1"? Yes! Stop searching and save it to 'product'.
    // - If you clicked the burger link, it will check item 1 (no match), check item 2 ("burger-1" matches!), stop searching and save it.
    const product = productsDB.find(item => item.id === productId);


    // 3. INJECT THE DATA
    // If a matching item was found in your database, run this block to fill the blanks:
    if (product) {
        // Find the empty elements in product-detail.html using their IDs and push the text inside
        document.getElementById("nav-restaurant-name").textContent = product.restaurant; // Sets "Coffeemistry" OR "KFC"
        document.getElementById("detail-category").textContent = product.category;
        document.getElementById("detail-title").textContent = product.name;             // Sets "Iced Spanish Latte" OR "Zinger Burger"
        document.getElementById("detail-price").textContent = "Rs. " + product.price;
        
        if (product.originalPrice) {
            document.getElementById("detail-old-price").textContent = "Rs. " + product.originalPrice;
            document.getElementById("detail-old-price").style.display = "inline";
        } else {
            document.getElementById("detail-old-price").style.display = "none";
        }

        document.getElementById("detail-rating").textContent = product.rating;
        document.getElementById("detail-reviews").textContent = product.reviewCount;
        document.getElementById("detail-delivery").textContent = product.deliveryFee;
        document.getElementById("detail-min-order").textContent = product.minOrder;
        document.getElementById("detail-desc").textContent = product.description;

        // Swaps the placeholder source for the actual clicked product image URL
        const imgElement = document.getElementById("detail-img");
        imgElement.src = product.image;
        imgElement.classList.remove("hidden"); // Shows the image cleanly
        
        // Dynamically changes your web browser tab title to show the current item name!
        document.title = product.name + " - Food Panda";
        
        
        // ==========================================
        // 4. HANDLE "ADD TO FAVOURITES" BUTTON
        // ==========================================
        const addToFavButton = document.getElementById('addToFavButton');
        
        if (addToFavButton) {
            // Check if this product is already in favorites
            updateFavButtonState(product.id);
            
            // When user clicks the button
            addToFavButton.addEventListener('click', () => {
                toggleFavourite(product.id);
            });
        }
        
    } else {
        // If someone types an incorrect link manually like ?id=biryani-9999 which isn't in your products.js
        document.getElementById("detail-title").textContent = "Product Not Found";
        document.getElementById("detail-desc").textContent = "Sorry, we couldn't find the item you are looking for.";
    }
});


// ==========================================
// FAVORITE HELPER FUNCTIONS
// ==========================================

// Function to check if product is in favorites and update button styling
function updateFavButtonState(productId) {
    const favourites = JSON.parse(localStorage.getItem('fp_favourites')) || [];
    const addToFavButton = document.getElementById('addToFavButton');
    
    if (favourites.includes(productId)) {
        // Product is already favorited
        addToFavButton.classList.add('bg-pink-50', 'text-pink-600', 'border-pink-300');
        addToFavButton.classList.remove('text-gray-800', 'border-gray-300');
        addToFavButton.innerHTML = '<i class="fa-solid fa-heart text-pink-600"></i> Added to favourites';
    } else {
        // Product is not favorited
        addToFavButton.classList.remove('bg-pink-50', 'text-pink-600', 'border-pink-300');
        addToFavButton.classList.add('text-gray-800', 'border-gray-300');
        addToFavButton.innerHTML = '<i class="fa-regular fa-heart"></i> Add to favourites';
    }
}

// Function to add/remove from favorites
function toggleFavourite(productId) {
    // Get current favorites from localStorage
    let favourites = JSON.parse(localStorage.getItem('fp_favourites')) || [];
    
    // Check if product is already in favorites
    if (favourites.includes(productId)) {
        // Remove it
        favourites = favourites.filter(id => id !== productId);
        alert('Removed from favourites');
    } else {
        // Add it
        favourites.push(productId);
        alert('Added to favourites!');
    }
    
    // Save the updated list back to localStorage
    localStorage.setItem('fp_favourites', JSON.stringify(favourites));
    
    // Update button styling
    updateFavButtonState(productId);
}