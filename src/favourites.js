// src/favourites.js
// This script runs on favourites.html and displays all saved favorite products

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. GET THE CONTAINER WHERE WE'LL ADD ITEMS
    // ==========================================
    const favouritesContainer = document.getElementById('favouritesContainer');
    const emptyState = document.getElementById('emptyState');
    
    
    // ==========================================
    // 2. READ FAVORITES FROM LOCALSTORAGE
    // ==========================================
    // Get the favorites list from browser storage
    // If nothing is saved, it returns an empty array []
    const favouriteIds = JSON.parse(localStorage.getItem('fp_favourites')) || [];
    
    
    // ==========================================
    // 3. IF NO FAVORITES, SHOW EMPTY STATE
    // ==========================================
    if (favouriteIds.length === 0) {
        favouritesContainer.style.display = 'none';
        emptyState.classList.remove('hidden');
        return; // Exit the script
    }
    
    
    // ==========================================
    // 4. FIND AND DISPLAY EACH FAVORITE PRODUCT
    // ==========================================
    favouriteIds.forEach(productId => {
        // Find this product in the productsDB array
        const product = productsDB.find(item => item.id === productId);
        
        // If product exists in database, create and add a card
        if (product) {
            const card = createFavouriteCard(product);
            favouritesContainer.appendChild(card);
        }
    });
    
    
    // ==========================================
    // 5. FUNCTION TO CREATE A FAVORITE CARD
    // ==========================================
    function createFavouriteCard(product) {
        // Create a wrapper div for the whole card
        const cardWrapper = document.createElement('div');
        cardWrapper.className = 'bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden';
        
        // Create image container
        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'image-wrapper rounded-t-xl overflow-hidden relative group h-48';
        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;
        img.className = 'w-full h-full object-cover transition-transform duration-200 group-hover:scale-105';
        imageWrapper.appendChild(img);
        
        // Create favorite button (heart icon) - positioned on top of image
        const favButton = document.createElement('button');
        favButton.className = 'absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-100 transition-all active:scale-95';
        favButton.innerHTML = '<i class="fa-solid fa-heart text-pink-600 text-sm"></i>';
        favButton.addEventListener('click', (e) => {
            e.preventDefault();
            removeFavourite(product.id);
        });
        imageWrapper.appendChild(favButton);
        
        // Create content wrapper
        const contentWrapper = document.createElement('div');
        contentWrapper.className = 'p-3';
        
        // Create header with name and rating
        const header = document.createElement('div');
        header.className = 'flex items-center justify-between mb-2';
        
        const name = document.createElement('h3');
        name.className = 'text-sm font-bold text-gray-900 line-clamp-1';
        name.textContent = product.name;
        
        const rating = document.createElement('p');
        rating.className = 'text-xs text-gray-600';
        rating.innerHTML = `<i class="fa-solid fa-star text-yellow-500 mr-1"></i>${product.rating} <span class="text-gray-400">${product.reviewCount}</span>`;
        
        header.appendChild(name);
        header.appendChild(rating);
        contentWrapper.appendChild(header);
        
        // Create description
        const desc = document.createElement('p');
        desc.className = 'text-xs text-gray-600 mb-2 line-clamp-2';
        desc.textContent = product.description;
        contentWrapper.appendChild(desc);
        
        // Create delivery info
        const delivery = document.createElement('p');
        delivery.className = 'text-xs text-black mb-2';
        delivery.innerHTML = `<i class="fa-solid fa-truck-fast mr-1 text-pink-600"></i>${product.deliveryFee}`;
        contentWrapper.appendChild(delivery);
        
        // Create view button
        const viewButton = document.createElement('a');
        viewButton.href = `product-detail.html?id=${product.id}`;
        viewButton.className = 'block w-full text-center bg-pink-50 text-pink-600 py-2 rounded-lg font-medium text-sm hover:bg-pink-100 transition-colors active:scale-95';
        viewButton.textContent = 'View Details';
        contentWrapper.appendChild(viewButton);
        
        // Assemble the card
        cardWrapper.appendChild(imageWrapper);
        cardWrapper.appendChild(contentWrapper);
        
        return cardWrapper;
    }
    
    
    // ==========================================
    // 6. FUNCTION TO REMOVE FROM FAVORITES
    // ==========================================
    function removeFavourite(productId) {
        // Get current favorites
        let favourites = JSON.parse(localStorage.getItem('fp_favourites')) || [];
        
        // Remove this product from the list
        favourites = favourites.filter(id => id !== productId);
        
        // Save updated list back to localStorage
        localStorage.setItem('fp_favourites', JSON.stringify(favourites));
        
        // Refresh the page to show updated list
        location.reload();
    }
    
});