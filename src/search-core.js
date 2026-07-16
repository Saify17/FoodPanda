/**
 * APP CONTROLLER: Handles Headers, Modals, Auth State, and Search
 */
function initAppController() {
    // --- 1. STATE & ELEMENTS ---
    const user = JSON.parse(localStorage.getItem('fp_currentUser'));

    // Header elements
    const desktopAuth = document.getElementById('desktopAuthContainer');      // Login/Signup Buttons
    const desktopProfile = document.getElementById('desktopProfileContainer'); // Profile Icon/Name
    const mobileAuth = document.getElementById('mobileLoginTrigger');        // Mobile Icon
    const mobileProfile = document.getElementById('mobileProfileContainer'); // Mobile Profile Dropdown
    const userNameDisplay = document.getElementById('desktopUserName');      // Display Name

    // Modal elements
    const authModal = document.getElementById('authInputModal');
    const authTitle = document.getElementById('authFormTitle');
    const nameField = document.getElementById('nameFieldContainer');

    // --- 2. HEADER SYNC (The "Switching" Logic) ---
    function renderHeader() {
        const currentUser = JSON.parse(localStorage.getItem('fp_currentUser'));

        if (currentUser) {
            // LOGGED IN STATE
            if (desktopAuth) desktopAuth.classList.add('hidden');
            if (mobileAuth) mobileAuth.classList.add('hidden');

            if (desktopProfile) desktopProfile.classList.remove('hidden');
            if (mobileProfile) mobileProfile.classList.remove('hidden');

            if (userNameDisplay) userNameDisplay.innerText = currentUser.name;
        } else {
            // LOGGED OUT STATE
            if (desktopAuth) desktopAuth.classList.remove('hidden');
            if (mobileAuth) mobileAuth.classList.remove('hidden');

            if (desktopProfile) desktopProfile.classList.add('hidden');
            if (mobileProfile) mobileProfile.classList.add('hidden');
        }
    }

    // --- 3. MODAL LOGIC (Switching between Login/Signup) ---
    window.openAuthModal = (mode) => {
        authModal.classList.remove('hidden');
        if (mode === 'signup') {
            authTitle.innerText = 'Sign Up';
            nameField.classList.remove('hidden');
        } else {
            authTitle.innerText = 'Login';
            nameField.classList.add('hidden');
        }
    };

    // Close Modal
    const closeAuthBtn = document.getElementById('closeAuthInputForm');
    if (closeAuthBtn) {
        closeAuthBtn.addEventListener('click', () => {
            authModal.classList.add('hidden');
        });
    }

    // --- 4. AUTH ACTIONS ---
    window.handleLogout = () => {
        localStorage.removeItem('fp_currentUser');
        renderHeader();
        alert("You have logged out.");
    };

    // Placeholder for actual login logic (e.g., fetch request)
    window.simulateLogin = (name) => {
        const userData = { name: name || "User" };
        localStorage.setItem('fp_currentUser', JSON.stringify(userData));
        authModal.classList.add('hidden');
        renderHeader();
    };

    // --- 5. STORE LINKS ---
    document.querySelectorAll('.store-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.innerText.includes('App Store')) {
                window.open('https://apps.apple.com/app/foodpanda-food-delivery/id758103884', '_blank');
            } else {
                window.open('https://play.google.com/store/apps/details?id=com.global.foodpanda.android', '_blank');
            }
        });
    });

    // --- 6. SEARCH FILTER ---
    const searchInput = document.getElementById('searchInput');

    if (searchInput) {
        const searchableItems = Array.from(document.querySelectorAll('[data-search-item]'))
            .filter((item) => {
                const hasImage = item.querySelector('img');
                const hasHeading = item.querySelector('h1, h2, h3, h4, h5, h6');
                const textContent = (item.textContent || '').replace(/\s+/g, ' ').trim();
                return (hasImage || hasHeading || textContent.length < 80) && !item.closest('[data-search-ignore="true"]');
            });

        let noResultsBox = document.getElementById('no-results');
        if (!noResultsBox) {
            noResultsBox = document.createElement('div');
            noResultsBox.id = 'no-results';
            noResultsBox.className = 'hidden py-10 text-center text-gray-500';
            noResultsBox.innerHTML = '<p class="text-lg">No results found.</p>';
            document.body.appendChild(noResultsBox);
        }

        const applySearch = (query) => {
            const normalizedQuery = query.trim().toLowerCase();
            let visibleCount = 0;

            searchableItems.forEach((item) => {
                const text = (item.getAttribute('data-search-text') || item.textContent || '').toLowerCase();
                const matches = normalizedQuery === '' || text.includes(normalizedQuery);
                item.style.display = matches ? '' : 'none';
                if (matches) visibleCount += 1;
            });

            if (normalizedQuery && visibleCount === 0) {
                noResultsBox.classList.remove('hidden');
            } else {
                noResultsBox.classList.add('hidden');
            }
        };

        searchInput.addEventListener('input', (event) => applySearch(event.target.value));
        searchInput.addEventListener('keyup', (event) => applySearch(event.target.value));
        searchInput.addEventListener('change', (event) => applySearch(event.target.value));
        applySearch('');
    }

    // Run on Load
    renderHeader();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAppController);
} else {
    initAppController();
}
