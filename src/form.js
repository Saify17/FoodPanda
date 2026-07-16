// ==========================================
// 1. DOM ELEMENT SELECTORS
// ==========================================
// Initial Welcome Modals
const desktopWelcomeModal = document.getElementById('loginModal2');
const mobileWelcomeModal = document.getElementById('loginModal');
const closeFormDesktop = document.getElementById('closeFormDesktop');
const closeFormMobile = document.getElementById('closeFormMobile');

// Auth (Input) Modal
const authInputModal = document.getElementById('authInputModal');
const closeAuthInputForm = document.getElementById('closeAuthInputForm');
const authFormTitle = document.getElementById('authFormTitle');
const authFormSubtitle = document.getElementById('authFormSubtitle');
const nameFieldContainer = document.getElementById('nameFieldContainer');
const authNameInput = document.getElementById('authNameInput');
const authEmailInput = document.getElementById('authEmailInput');
const authPasswordInput = document.getElementById('authPasswordInput');
const authTermsText = document.getElementById('authTermsText');
const authSubmitActionButton = document.getElementById('authSubmitActionButton');

// Header Buttons
const desktopLoginBtn = document.getElementById('desktopLoginBtn');
const desktopSignUpBtn = document.getElementById('desktopSignUpBtn');
const mobileProfileBtn = document.getElementById('mobileProfileBtn');

// Track if the user is logging in or signing up
let isSignUpMode = false;


// ==========================================
// 2. MODAL OPEN/CLOSE LOGIC
// ==========================================
function openModal(modalElement) {
    modalElement.classList.remove('hidden');
}

function closeModal(modalElement) {
    modalElement.classList.add('hidden');
}

// Close welcome modals when clicking the 'X'
if(closeFormDesktop) closeFormDesktop.addEventListener('click', () => closeModal(desktopWelcomeModal));
if(closeFormMobile) closeFormMobile.addEventListener('click', () => closeModal(mobileWelcomeModal));

// Close Auth Input form when clicking the 'X'
if(closeAuthInputForm) closeAuthInputForm.addEventListener('click', () => closeModal(authInputModal));


// ==========================================
// 3. HEADER CLICKS -> OPEN WELCOME MODALS
// ==========================================
if(desktopLoginBtn) desktopLoginBtn.addEventListener('click', () => openModal(desktopWelcomeModal));
if(desktopSignUpBtn) desktopSignUpBtn.addEventListener('click', () => openModal(desktopWelcomeModal));

if(mobileProfileBtn) {
    mobileProfileBtn.addEventListener('click', () => {
        const isLoggedIn = localStorage.getItem('fp_logged_in') === 'true';
        if (!isLoggedIn) {
            openModal(mobileWelcomeModal);
        }
    });
}


// ==========================================
// 4. TRANSITION FROM WELCOME MODAL TO AUTH MODAL
// ==========================================
function triggerAuthModal(mode) {
    closeModal(desktopWelcomeModal);
    closeModal(mobileWelcomeModal);

    if (mode === 'signup') {
        isSignUpMode = true;
        authFormTitle.textContent = 'Sign Up';
        authFormSubtitle.textContent = 'Create an account to continue';
        nameFieldContainer.classList.remove('hidden'); 
        authTermsText.classList.remove('hidden'); 
    } else {
        isSignUpMode = false;
        authFormTitle.textContent = 'Login';
        authFormSubtitle.textContent = 'Please enter your details to proceed';
        nameFieldContainer.classList.add('hidden'); 
        authTermsText.classList.add('hidden'); 
    }
    openModal(authInputModal);
}

document.querySelectorAll('button').forEach(button => {
    const text = button.textContent.trim();
    if (text === 'Login' && !button.id.includes('desktopLoginBtn')) {
        button.addEventListener('click', () => triggerAuthModal('login'));
    }
    if (text === 'Sign Up' && !button.id.includes('desktopSignUpBtn')) {
        button.addEventListener('click', () => triggerAuthModal('signup'));
    }
});


// ==========================================
// 5. PROPER AUTHENTICATION & LOCAL STORAGE
// ==========================================
authSubmitActionButton.addEventListener('click', () => {
    // .trim() removes accidental spaces before/after the text
    const email = authEmailInput.value.trim();
    const password = authPasswordInput.value;
    
    // 1. Basic Empty Field Validation
    if (!email || !password) {
        alert("Please fill out all fields.");
        return;
    }

    // 2. Proper Email Format Validation (Regex)
    // This checks if the email has text, an '@' symbol, text, a dot '.', and text
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address (e.g., user@example.com).");
        return;
    }

    // 3. Fetch our "Database" of users from local storage
    // If it doesn't exist yet, create an empty object {}
    let usersDatabase = JSON.parse(localStorage.getItem('fp_users_db')) || {};

    if (isSignUpMode) {
        // --- SIGN UP LOGIC ---
        const name = authNameInput.value.trim();
        if (!name) {
            alert("Please enter your full name.");
            return;
        }

        // Check if the email is already registered in our database
        if (usersDatabase[email]) {
            alert("An account with this email already exists! Please log in instead.");
            return;
        }

        // Save the new user to our database object
        usersDatabase[email] = {
            name: name,
            password: password
        };

        // Save the updated database back to Local Storage
        localStorage.setItem('fp_users_db', JSON.stringify(usersDatabase));
        
        // Log the user in immediately after signing up
        localStorage.setItem('fp_current_user_name', name);
        localStorage.setItem('fp_current_user_email', email); // <--- ADD THIS
        localStorage.setItem('fp_logged_in', 'true');
        alert("Sign up successful! Welcome, " + name);

    } else {
        // --- LOGIN LOGIC ---
        // Check if the email exists in our database
        if (!usersDatabase[email]) {
            alert("No account found with this email. Please sign up first.");
            return;
        }

        // If email exists, check if the password matches the saved password
        if (usersDatabase[email].password !== password) {
            alert("Incorrect password! Please try again.");
            return;
        }

        // If email and password are correct, log them in!
        // We pull the specific user's name from the database to display it
        const loggedInUserName = usersDatabase[email].name;
        localStorage.setItem('fp_current_user_name', loggedInUserName);
        localStorage.setItem('fp_current_user_email', email); // <--- ADD THIS
        localStorage.setItem('fp_logged_in', 'true');
        
        alert("Login successful! Welcome back, " + loggedInUserName);
    }

    // Clear inputs and close modal
    authNameInput.value = '';
    authEmailInput.value = '';
    authPasswordInput.value = '';
    closeModal(authInputModal);

    // Update Header UI
    updateHeaderUI();
});

// Logout function
function logoutUser() {
    // Remove login status and clear the active session name
    localStorage.removeItem('fp_logged_in');
    localStorage.removeItem('fp_current_user_name'); 
    localStorage.removeItem('fp_current_user_email'); // <--- ADD THIS
    // Notice we DO NOT remove 'fp_users_db', so the accounts stay registered forever!
    
    updateHeaderUI();
}


// ==========================================
// 6. DYNAMIC UI UPDATES (HEADERS)
// ==========================================
let desktopFav;
function updateHeaderUI() {
    const isLoggedIn = localStorage.getItem('fp_logged_in') === 'true';
    // Get the name of the CURRENTLY logged-in user
    const userName = localStorage.getItem('fp_current_user_name') || 'User';

    // Desktop UI Logic
    let desktopUserMenu = document.getElementById('desktopUserMenuWrapper');
    
    if (isLoggedIn) {
        if(desktopLoginBtn) desktopLoginBtn.style.display = 'none';
        if(desktopSignUpBtn) desktopSignUpBtn.style.display = 'none';

        if (!desktopUserMenu) {
            desktopUserMenu = document.createElement('div');
            desktopUserMenu.id = 'desktopUserMenuWrapper';
            desktopUserMenu.className = 'relative inline-block text-left headSection z-50 ';

            desktopFav = document.createElement('div');
desktopFav.id = "desktopFavBtn";                        desktopFav.className = 'relative inline-block text-left headSection z-50';
                        desktopFav.innerHTML= `
                <div id="FavBtn" class="flex items-center gap-2 rounded-lg px-3 py-1 cursor-pointer hover:bg-gray-100 select-none ">
                    <i class="fa-regular fa-heart text-[22px]"></i>
                    <span class="text-md font-semibold">Fav</span>
                    
                </div>`

            
            desktopUserMenu.innerHTML = `
                <div id="desktopUserBtn" class="flex items-center gap-2 rounded-lg px-3 py-1 cursor-pointer hover:bg-gray-100 select-none">
                    <i class="fa-regular fa-user text-xl"></i> 
                    <span class="text-md font-semibold">${userName}</span>
                    <i class="fa-solid fa-angle-down text-pink-600"></i>
                </div>
                <div id="desktopProfileDropdown" class="hidden absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg border border-gray-100">
                    <div class="flex flex-col p-1">
                        <button id="desktopProfileMenuBtn" class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">Profile</button>
                        <button class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">Orders</button>
                        <hr class="my-1 border-gray-200">
                        <button id="desktopLogoutAction" class="w-full text-left px-4 py-2 text-sm text-pink-600 font-semibold hover:bg-gray-100 rounded">Logout</button>
                    </div>
                </div>
            `;
            
            desktopSignUpBtn.parentNode.insertBefore(desktopUserMenu, desktopSignUpBtn.nextSibling);
desktopUserMenu.parentNode.insertBefore(desktopFav, desktopUserMenu.nextSibling);

            document.getElementById('desktopUserBtn').addEventListener('click', (e) => {
                e.stopPropagation();
                document.getElementById('desktopProfileDropdown').classList.toggle('hidden');
            });

            document.getElementById('desktopProfileMenuBtn').addEventListener('click', openProfileModal);
            document.getElementById('desktopFavBtn').addEventListener('click', () => {
    window.location.href = 'favourites.html';
});

            


            document.getElementById('desktopLogoutAction').addEventListener('click', logoutUser);
        } else {
            desktopUserMenu.style.display = 'inline-block';
            desktopUserMenu.querySelector('span').textContent = userName; 
        }
    } else {
    if(desktopLoginBtn) desktopLoginBtn.style.display = 'block';
    if(desktopSignUpBtn) desktopSignUpBtn.style.display = 'block';
    if(desktopUserMenu) desktopUserMenu.style.display = 'none';
    if(desktopFav) desktopFav.style.display = 'none';
}

    // Mobile UI Logic
    if (isLoggedIn) {
        // USER IS LOGGED IN: show dropdown with Profile, Orders, Logout
        mobileProfileBtn.innerHTML = `
            <div class="relative inline-block text-left">
                <div id="mobileUserBtn" class="flex items-center gap-1 cursor-pointer text-black">
                    <i class="fa-regular fa-user text-xl"></i>
                    <span class="font-medium text-sm hidden sm:block">${userName}</span>
                    <i class="fa-solid fa-angle-down text-pink-600 text-xs"></i>
                </div>
                <div id="mobileProfileDropdown" class="hidden absolute left-0 mt-2 w-40 bg-white rounded-md shadow-lg border border-gray-100 z-[999]">
                    <div class="flex flex-col p-1">
                        <button id="mobileFavsMenuBtn" class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded cursor-pointer">
                            <i class="fa-solid fa-heart mr-2 text-pink-600"></i>My Favourites
                        </button>
                        <button id="mobileProfileMenuBtn" class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                            <i class="fa-solid fa-user mr-2 text-blue-600"></i>Profile
                        </button>
                        <button id="mobileOrdersBtn" class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                            <i class="fa-solid fa-receipt mr-2 text-orange-600"></i>Orders
                        </button>
                        <button id="mobileLogoutAction" class="w-full text-left px-4 py-2 text-sm text-pink-600 font-semibold hover:bg-gray-100 rounded">
                            <i class="fa-solid fa-sign-out-alt mr-2"></i>Logout
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        setTimeout(() => {
            // Toggle dropdown
            document.getElementById('mobileUserBtn').addEventListener('click', (e) => {
                e.stopPropagation();
                document.getElementById('mobileProfileDropdown').classList.toggle('hidden');
            });
            
            // Profile button
            document.getElementById('mobileProfileMenuBtn').addEventListener('click', () => {
                document.getElementById('mobileProfileDropdown').classList.add('hidden');
                openProfileModal();
            });
            
            // Favourites button
            document.getElementById('mobileFavsMenuBtn').addEventListener('click', () => {
                document.getElementById('mobileProfileDropdown').classList.add('hidden');
                window.location.href = 'favourites.html';
            });
            
            // Orders button — navigate directly to orders.html
            // NOTE: This is DIFFERENT from the desktop version. Mobile just goes to
            // orders.html directly instead of opening a popup, preventing any
            // event-delegation conflicts with form.js.
            document.getElementById('mobileOrdersBtn').addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                document.getElementById('mobileProfileDropdown').classList.add('hidden');
                window.location.href = 'orders.html';
            });
            
            // Logout button
            document.getElementById('mobileLogoutAction').addEventListener('click', logoutUser);
        }, 100);
    } else {
        // USER IS NOT LOGGED IN: show a simple Login button, NOT a dropdown
        // This prevents triggering form modals unexpectedly.
        mobileProfileBtn.innerHTML = `
            <button id="mobileLoginTrigger" class="flex items-center gap-2 px-3 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors text-sm font-medium">
                <i class="fa-solid fa-sign-in-alt"></i>
                <span class="hidden sm:inline">Login</span>
            </button>
        `;
        
        setTimeout(() => {
            document.getElementById('mobileLoginTrigger').addEventListener('click', () => {
                openLoginSignUpModal(); // This DOES show the form, which is correct when not logged in
            });
        }, 100);
    }
}

window.addEventListener('click', () => {
    const deskDrop = document.getElementById('desktopProfileDropdown');
    const mobDrop = document.getElementById('mobileProfileDropdown');
    if(deskDrop && !deskDrop.classList.contains('hidden')) deskDrop.classList.add('hidden');
    if(mobDrop && !mobDrop.classList.contains('hidden')) mobDrop.classList.add('hidden');
});

function openProfileModal() {
    window.location.href = 'profile.html';
}

// ==========================================
// 7. APP STORE LINKS & SOCIAL LOGIN ROOMS
// ==========================================
document.querySelectorAll('button').forEach(btn => {
    const text = btn.textContent.trim();
    if (text === 'App Store') {
        btn.addEventListener('click', () => {
            window.open('https://apps.apple.com/app/foodpanda-food-delivery/id758103884', '_blank');
        });
    }
    if (text === 'Play Store') {
        btn.addEventListener('click', () => {
            window.open('https://play.google.com/store/apps/details?id=com.global.foodpanda.android', '_blank');
        });
    }
    if (text.includes('Continue with Facebook')) {
        btn.addEventListener('click', () => console.log('Facebook Login triggered'));
    }
    if (text.includes('Continue with Google')) {
        btn.addEventListener('click', () => console.log('Google Login triggered'));
    }
    if (text.includes('Continue with Apple')) {
        btn.addEventListener('click', () => console.log('Apple Login triggered'));
    }
});

// ==========================================
// 8. INITIALIZE ON PAGE LOAD
// ==========================================
updateHeaderUI();
// ==========================================
// 9. PROFILE PAGE SPECIFIC LOGIC (TASK 1)
// ==========================================
// 9. PROFILE PAGE DASHBOARD LOGIC (TASK 2)
// ==========================================

// Function to handle opening the profile page from the header
function openProfileModal() {
    window.location.href = 'profile.html';
}

document.addEventListener('DOMContentLoaded', () => {
    // Check if we are actually on profile.html by looking for the email input
    const profileEmailInput = document.getElementById('profileEmailInput');
    
    if (profileEmailInput) {
        // 1. Grab all the inputs and buttons from the DOM
        const firstNameInput = document.getElementById('profileFirstNameInput');
        const lastNameInput = document.getElementById('profileLastNameInput');
        const phoneInput = document.getElementById('profilePhoneInput');
        const addressInput = document.getElementById('profileAddressInput');
        
        const currentPasswordInput = document.getElementById('currentPasswordInput');
        const newPasswordInput = document.getElementById('newPasswordInput');
        
        const saveGeneralBtn = document.getElementById('saveGeneralBtn');
        const saveAddressBtn = document.getElementById('saveAddressBtn');
        const savePasswordBtn = document.getElementById('savePasswordBtn');

        // 2. Fetch the Database and the Current User's Email
        let usersDatabase = JSON.parse(localStorage.getItem('fp_users_db')) || {};
        const currentEmail = localStorage.getItem('fp_current_user_email');
        
        // 3. AUTOFILL: If the user is logged in, fill their data
        if (currentEmail && usersDatabase[currentEmail]) {
            const user = usersDatabase[currentEmail];
            
            profileEmailInput.value = currentEmail;
            
            // If they just signed up, their name is saved under 'user.name'. 
            // If they've saved here before, it will be 'user.firstName'.
            firstNameInput.value = user.firstName || user.name || '';
            lastNameInput.value = user.lastName || '';
            phoneInput.value = user.phone || '';
            addressInput.value = user.address || '';
        } else {
            // Security: If they somehow reach this page without being logged in, kick them out
            window.location.href = 'index.html';
            return;
        }

        // --- HELPER FUNCTION TO SAVE TO DATABASE ---
        function saveToDB(updatedFields) {
            // Merge the new data with the existing user data
            usersDatabase[currentEmail] = { ...usersDatabase[currentEmail], ...updatedFields };
            
            // Save the updated database back to Local Storage
            localStorage.setItem('fp_users_db', JSON.stringify(usersDatabase));
            
            // If they updated their first name, update the active session name for the header
            if (updatedFields.firstName) {
                 localStorage.setItem('fp_current_user_name', updatedFields.firstName);
                 updateHeaderUI(); // Refreshes the header to show the new name
            }
        }

        // 4. ACTION: Save General Info (Names & Phone)
        if (saveGeneralBtn) {
            saveGeneralBtn.addEventListener('click', () => {
                saveToDB({
                    firstName: firstNameInput.value.trim(),
                    lastName: lastNameInput.value.trim(),
                    phone: phoneInput.value.trim()
                });
                alert("Profile information saved successfully!");
            });
        }

        // 5. ACTION: Save Address
        if (saveAddressBtn) {
            saveAddressBtn.addEventListener('click', () => {
                saveToDB({
                    address: addressInput.value.trim()
                });
                alert("Address saved successfully!");
            });
        }

        // 6. ACTION: Save Password
        if (savePasswordBtn) {
            savePasswordBtn.addEventListener('click', () => {
                const currentPass = currentPasswordInput.value;
                const newPass = newPasswordInput.value;
                
                if (!currentPass || !newPass) {
                    alert("Please enter both your current and new password.");
                    return;
                }
                
                // Verify the current password matches the database
                if (usersDatabase[currentEmail].password !== currentPass) {
                    alert("Incorrect current password! Update failed.");
                    return;
                }
                
                // Save new password
                saveToDB({ password: newPass });
                
                // Clear the boxes after saving
                currentPasswordInput.value = '';
                newPasswordInput.value = '';
                alert("Password updated successfully!");
            });
        }
        
        // --- VISUAL POLISH: Make "Save" buttons turn pink when typed in ---
        function activateButton(btn) {
            btn.classList.remove('cursor-not-allowed', 'bg-gray-200', 'text-gray-500');
            btn.classList.add('bg-pink-600', 'text-white');
        }

        [firstNameInput, lastNameInput, phoneInput].forEach(input => {
            input.addEventListener('input', () => activateButton(saveGeneralBtn));
        });
        
        addressInput.addEventListener('input', () => activateButton(saveAddressBtn));
        
        [currentPasswordInput, newPasswordInput].forEach(input => {
            input.addEventListener('input', () => activateButton(savePasswordBtn));
        });
    }
}); 