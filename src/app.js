const Trigger = document.querySelector('#drop-down');
const dropDownMenue = document.querySelector('#drop-downBtn');
if (Trigger && dropDownMenue) {
  Trigger.addEventListener('click', function() {
    dropDownMenue.classList.toggle('hidden');
  });

  // Optional: Close the dropdown if the user clicks anywhere else on the screen
  window.addEventListener('click', function(evt) {
    if (!Trigger.contains(evt.target) && !dropDownMenue.contains(evt.target)) {
      dropDownMenue.classList.add('hidden');
    }
  });
}





   const btn = document.getElementById('toggle-btn');
  const extra = document.getElementById('extra-items');
  let expanded = false;

  if (btn && extra) {
    btn.addEventListener('click', () => {
      expanded = !expanded;
      extra.classList.toggle('hidden', !expanded);
      btn.textContent = expanded ? 'Show Less' : 'Show More';
    });
  }


  (function() {
    const track = document.getElementById('sliderTrack');
    const btnLeft = document.getElementById('slideLeft');
    const btnRight = document.getElementById('slideRight');
  
    if (!track || !btnLeft || !btnRight) return;
  
    const SCROLL_STEP = 140;
    const LEFT_SCROLL_GAP = 12; 
    const RIGHT_THRESHOLD = 2;
  
    function setArrowVisible(btn, visible) {
      btn.classList.toggle('hidden', !visible);
      btn.classList.toggle('flex', visible);
    }
  
    function updateArrowVisibility() {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const scrollLeft = track.scrollLeft;
  
      const canScrollLeft = scrollLeft > LEFT_SCROLL_GAP;
      const canScrollRight = maxScroll > RIGHT_THRESHOLD && scrollLeft < maxScroll - RIGHT_THRESHOLD;
  
      setArrowVisible(btnLeft, canScrollLeft);
      setArrowVisible(btnRight, canScrollRight);
    }
  
    function scrollTabs(direction) {
      track.scrollBy({ left: direction * SCROLL_STEP, behavior: 'smooth' });
    }
  
    // FIXED: Added e.preventDefault() to block default browser button/link actions
    btnLeft.addEventListener('click', (e) => {
      e.preventDefault();
      scrollTabs(-1);
    });
  
    btnRight.addEventListener('click', (e) => {
      e.preventDefault();
      scrollTabs(1);
    });
  
    track.addEventListener('scroll', updateArrowVisibility, { passive: true });
    window.addEventListener('resize', updateArrowVisibility);
  
    track.scrollLeft = 0;
    updateArrowVisibility();
  })();

  



                      // js for form
                      (function() {
  // 1. SELECTORS: Capture our fresh DOM elements into script memory variables
  const modalWrapper = document.getElementById('loginModal'); // The full-screen black backdrop overlay
  const openButton = document.getElementById('mobileProfileBtn'); // The mobile user avatar icon button
  const closeButton = document.getElementById('closeFormMobile'); // The inner absolute white (X) button
  const formCard = document.getElementById('form'); // The white inner content card box
  

  // Safety Shield Check: Stops execution if components are missing from the current page view
  if (!modalWrapper || !openButton || !closeButton || !formCard) return;

  // 2. OPEN ENGINE EVENT: Removes hidden class and appends layout flex mode to center it up
  openButton.addEventListener('click', () => {
    modalWrapper.classList.remove('hidden');
    modalWrapper.classList.add('flex');
  });

  // 3. CLOSE ENGINE EVENT: Returns layout back to deep hidden state layout structures
  closeButton.addEventListener('click', () => {
    modalWrapper.classList.remove('flex');
    modalWrapper.classList.add('hidden');
  });

  // 4. CLICK OUTSIDE ENGINE EVENT: Drops focus window if backdrop space is hit
  modalWrapper.addEventListener('click', (event) => {
    // If the element that the user clicked on is NOT inside the boundary lines of the white formCard...
    if (!formCard.contains(event.target)) {
      modalWrapper.classList.remove('flex');
      modalWrapper.classList.add('hidden'); // Clear modal window out of view cleanly
    }
  });
})();




                   //  js for the desktop section

document.addEventListener("DOMContentLoaded", () => {
  // Grab the structural components
  const masterModal = document.getElementById('loginModal2');

  // -------------------------------
  // Nested scroll handoff: right scroller -> page scroll
  // (So when right content is ~85-90% scrolled, body scroll starts too)
  // -------------------------------
  const rightScroller = document.getElementById('rightScroller');

  if (rightScroller) {
    const THRESHOLD_RATIO = 0.88; // near bottom
    let wheelLock = false;

    const getRatio = () => {
      const maxScroll = rightScroller.scrollHeight - rightScroller.clientHeight;
      if (maxScroll <= 0) return 0;
      return rightScroller.scrollTop / maxScroll;
    };

    rightScroller.addEventListener(
      'wheel',
      (e) => {
        if (wheelLock) return;

        const deltaY = e.deltaY;
        const scrollingDown = deltaY > 0;
        const scrollingUp = deltaY < 0;

        const maxScroll = rightScroller.scrollHeight - rightScroller.clientHeight;
        const atTop = rightScroller.scrollTop <= 0;
        const atBottom = maxScroll > 0 && rightScroller.scrollTop >= maxScroll;

        // DOWN ONLY (as per your explanation)
        if (scrollingDown) {
          const ratio = getRatio();

          // If right scroller is almost finished, push the remaining wheel to the page
          if (ratio >= THRESHOLD_RATIO && !atBottom) {
            e.preventDefault();
            wheelLock = true;
            window.scrollBy({ top: deltaY, left: 0, behavior: 'auto' });
            // small lock to avoid double-handling on high wheel events
            setTimeout(() => (wheelLock = false), 0);
          }
        }

        // If right is already at bottom, always let the page scroll
        if (scrollingDown && atBottom) {
          e.preventDefault();
          window.scrollBy({ top: deltaY, left: 0, behavior: 'auto' });
        }

        // OPTIONAL smoothness: when scrolling up, do NOT override right scroller
        // (lets it feel flexible and return to top nicely)
        // No preventDefault on wheel-up.
      },
      { passive: false }
    );
  }

  const innerCardWrapper = document.getElementById('masterModalWrapper');
  const crossCloseBtn = document.getElementById('closeFormDesktop');

  // Grab the two unique desktop buttons
  const loginBtn = document.getElementById('desktopLoginBtn');
  const signUpBtn = document.getElementById('desktopSignUpBtn');

  // Logic to show the modal panel
  const openModalLayout = () => {
    masterModal.classList.remove('hidden');
    masterModal.classList.add('flex');
  };

  // Logic to hide the modal panel
  const closeModalLayout = () => {
    masterModal.classList.remove('flex');
    masterModal.classList.add('hidden');
  };

  // Open triggers
  if (loginBtn) loginBtn.addEventListener('click', openModalLayout);
  if (signUpBtn) signUpBtn.addEventListener('click', openModalLayout);

  // Close trigger (X button)
  if (crossCloseBtn) crossCloseBtn.addEventListener('click', closeModalLayout);

  // Close trigger (Click outside the form wrapper)
  masterModal.addEventListener('click', (event) => {
    if (innerCardWrapper && !innerCardWrapper.contains(event.target)) {
      closeModalLayout();
    }
  });
});









                            // js for the map section
// Ensure the script runs after the HTML element is loaded on the screen
window.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize map and center it on Islamabad coordinates
    const foodpandaMap = L.map('foodpanda-live-map', {
        zoomControl: false,       // Hides the cluttering +/- zoom buttons to look clean like foodpanda
        attributionControl: false // Removes the copyright text strip at the bottom right
    }).setView([33.6844, 73.0479], 14);

    // 2. Add the clean map graphic tiles from OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(foodpandaMap);

    // 3. Drop a few mockup restaurant pins onto the map
    L.marker([33.6844, 73.0479]).addTo(foodpandaMap);
    L.marker([33.6890, 73.0530]).addTo(foodpandaMap);
    L.marker([33.6810, 73.0420]).addTo(foodpandaMap);
});




// near by restaurants
const scroller = document.getElementById('cardScroller');
const leftBtn = document.getElementById('scrollLeft');
const rightBtn = document.getElementById('scrollRight');

if (scroller && leftBtn && rightBtn) {
  scroller.scrollLeft = 0;

  function updateArrows() {
    const isAtStart = scroller.scrollLeft <= 5;
    const isAtEnd = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 5;

    leftBtn.classList.toggle('hidden', isAtStart);
    leftBtn.classList.toggle('flex', !isAtStart);
    
    rightBtn.classList.toggle('hidden', isAtEnd);
    rightBtn.classList.toggle('flex', !isAtEnd);
  }

  leftBtn.addEventListener('click', () => {
    scroller.scrollBy({ left: -scroller.clientWidth * 0.7, behavior: 'smooth' });
  });
  rightBtn.addEventListener('click', () => {
    scroller.scrollBy({ left: scroller.clientWidth * 0.7, behavior: 'smooth' });
  });

  scroller.addEventListener('scroll', updateArrows);
  window.addEventListener('resize', updateArrows);
  
  // Use a slight delay to ensure layout is complete before initial visibility check
  setTimeout(updateArrows, 100);
}


// SALE section carousel
const saleSections = document.querySelectorAll('.sale-section');

saleSections.forEach((section) => {
  const saleScroller = section.querySelector('.sale-card-scroller');
  const salePrevBtn = section.querySelector('.sale-prev-btn');
  const saleNextBtn = section.querySelector('.sale-next-btn');

  if (!saleScroller || !salePrevBtn || !saleNextBtn) return;

  function updateSaleArrows() {
    const isAtStart = saleScroller.scrollLeft <= 5;
    const isAtEnd = saleScroller.scrollLeft + saleScroller.clientWidth >= saleScroller.scrollWidth - 5;

    salePrevBtn.classList.toggle('hidden', isAtStart);
    salePrevBtn.classList.toggle('flex', !isAtStart);
    
    saleNextBtn.classList.toggle('hidden', isAtEnd);
    saleNextBtn.classList.toggle('flex', !isAtEnd);
  }

  salePrevBtn.addEventListener('click', () => {
    saleScroller.scrollBy({ left: -saleScroller.clientWidth * 0.7, behavior: 'smooth' });
  });
  saleNextBtn.addEventListener('click', () => {
    saleScroller.scrollBy({ left: saleScroller.clientWidth * 0.7, behavior: 'smooth' });
  });

  saleScroller.addEventListener('scroll', updateSaleArrows);
  window.addEventListener('resize', updateSaleArrows);
  setTimeout(updateSaleArrows, 100);
});

// Allow vertical wheel scrolling to continue to the page when the mouse is over a horizontal scroller
const chainedScrollers = document.querySelectorAll('.scroll-chain');
chainedScrollers.forEach((container) => {
  container.addEventListener('wheel', (e) => {
    if (e.shiftKey) return;

    const verticalIntent = Math.abs(e.deltaY) > Math.abs(e.deltaX);
    if (!verticalIntent) return;

    // Do not manually re-dispatch wheel scroll to the page here.
    // Let the browser handle native page scrolling for vertical wheel input.
  }, { passive: true });
});


                                // Currosial slider
const track = document.querySelector('.carousel-track');
const dots = Array.from(document.querySelectorAll('.dot'));
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

let currentIndex = 0;
const totalSlides = dots.length; // 3 segments altogether

if (track && dots.length > 0 && nextBtn && prevBtn) {
  function updateCarousel(index) {
    // Translate by index * 100% to slide exactly two items out of the way
    track.style.transform = `translateX(-${index * 100}%)`;
    
    // Update Tailwind classes on the pagination dots
    dots.forEach(dot => {
      dot.classList.remove('bg-pink-600');
      dot.classList.add('bg-gray-300');
    });
    
    dots[index].classList.remove('bg-gray-300');
    dots[index].classList.add('bg-pink-600');
    
    currentIndex = index;
  }

  // Arrow Button Listeners
  nextBtn.addEventListener('click', () => {
    let nextIndex = (currentIndex + 1 >= totalSlides) ? 0 : currentIndex + 1;
    updateCarousel(nextIndex);
  });

  prevBtn.addEventListener('click', () => {
    let prevIndex = (currentIndex - 1 < 0) ? totalSlides - 1 : currentIndex - 1;
    updateCarousel(prevIndex);
  });

  // Dot Click Listeners
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const targetIndex = parseInt(e.target.dataset.index, 10);
      if (!Number.isNaN(targetIndex)) {
        updateCarousel(targetIndex);
      }
    });
  });
} else {
  console.warn('Carousel initialization skipped: missing DOM elements.');
}






const track2 = document.querySelector('.carousel2-track');
const dots2 = Array.from(document.querySelectorAll('.dot2'));
const nextBtn2 = document.querySelector('.arrow2-next');
const prevBtn2 = document.querySelector('.arrow2-prev');

let currentIndex2 = 0;
const totalSlides2 = dots2.length; // 3 segments

function updateCarousel2(index) {
  // Move track by index * 100%
  track2.style.transform = `translateX(-${index * 100}%)`;

  // Update dots
  dots2.forEach(dot => {
    dot.classList.remove('bg-pink-600');
    dot.classList.add('bg-gray-300');
  });
  dots2[index].classList.remove('bg-gray-300');
  dots2[index].classList.add('bg-pink-600');

  currentIndex2 = index;
}

// Arrow listeners
nextBtn2.addEventListener('click', () => {
  let nextIndex = (currentIndex2 + 1 >= totalSlides2) ? 0 : currentIndex2 + 1;
  updateCarousel2(nextIndex);
});

prevBtn2.addEventListener('click', () => {
  let prevIndex = (currentIndex2 - 1 < 0) ? totalSlides2 - 1 : currentIndex2 - 1;
  updateCarousel2(prevIndex);
});

// Dot listeners
dots2.forEach(dot => {
  dot.addEventListener('click', (e) => {
    const targetIndex = parseInt(e.target.dataset.index, 10);
    if (!Number.isNaN(targetIndex)) {
      updateCarousel2(targetIndex);
    }
  });
});

// Init
updateCarousel2(0);



