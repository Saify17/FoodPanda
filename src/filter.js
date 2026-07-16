// ==========================================
// src/filter.js — STANDALONE FILTER ENGINE
// Link this AFTER src/productsDb.js (and ideally after src/cart.js) on
// index.html and index2.html:
//     <script src="src/productsDb.js"></script>
//     <script src="src/cart.js"></script>
//     <script src="src/filter.js"></script>
//
// It does NOT touch your existing HTML. It reads the filter sidebar that's
// already on the page (the same "Filters" block with name="sort",
// name="offers", name="cuisine", the "Ratings 4+"/"Super Restaurants"
// checkboxes, and the $ / $$ / $$$ price tiers) and, whenever something is
// selected, injects a "Filtered Results" grid built from productsDB right
// above your existing content — hiding your existing static sections while
// a filter is active, and restoring them exactly as they were the moment
// every filter is cleared.
// ==========================================

(function () {
  function init() {
    if (typeof productsDB === 'undefined') {
      console.error('filter.js: productsDB not found — make sure src/productsDb.js is linked BEFORE src/filter.js');
      return;
    }

    const mainContainer = document.querySelector('.Main-container');
    if (!mainContainer) {
      console.error('filter.js: .Main-container not found on this page — nothing to filter.');
      return;
    }

    // The content column is the sibling of the filter aside that carries
    // "flex-1" (same pattern used on every page in this project).
    const contentColumn = mainContainer.querySelector(':scope > .flex-1');
    if (!contentColumn) {
      console.error('filter.js: could not find the content column (".flex-1") next to the filter sidebar.');
      return;
    }

    // ------------------------------------------
    // 1. BUILD THE (HIDDEN) RESULTS SECTION — inserted once, purely additive
    // ------------------------------------------
    const resultsSection = document.createElement('div');
    resultsSection.id = 'filterResultsSection';
    resultsSection.className = 'hidden';
    resultsSection.innerHTML = `
      <div class="flex items-center justify-between my-3 py-2">
        <h2 class="text-2xl md:text-3xl font-semibold" id="filterResultsHeading">Filtered Results</h2>
        <button id="filterClearBtn" class="text-sm font-medium text-pink-600 hover:underline">Clear filters</button>
      </div>
      <p id="filterResultsNote" class="text-sm text-gray-500 mb-4 hidden"></p>
      <div id="filterResultsGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3 lg:gap-6"></div>
    `;
    contentColumn.insertBefore(resultsSection, contentColumn.firstChild);

    // Keep a live list of the page's original children so we can hide/show them.
    const originalNodes = Array.from(contentColumn.children).filter((el) => el !== resultsSection);

    // ------------------------------------------
    // 2. GRAB THE EXISTING FILTER CONTROLS (no HTML changes required)
    // ------------------------------------------
    const sortInputs = mainContainer.querySelectorAll('input[name="sort"]');
    const offerInputs = mainContainer.querySelectorAll('input[name="offers"]');
    const cuisineInputs = mainContainer.querySelectorAll('input[name="cuisine"]');

    // "Ratings 4+" / "Super Restaurants" checkboxes have no name/value in the
    // markup, so we find them by their label text instead.
    const quickFilterCheckboxes = {};
    mainContainer.querySelectorAll('label.inline-block.mt-2.select-none').forEach((label) => {
      const text = label.textContent.trim().replace(/\s+/g, ' ');
      const input = label.querySelector('input[type="checkbox"]');
      if (input) quickFilterCheckboxes[text] = input;
    });
    const ratingsInput = Object.entries(quickFilterCheckboxes).find(([t]) => t.includes('Ratings 4+'))?.[1];
    const superInput = Object.entries(quickFilterCheckboxes).find(([t]) => t.includes('Super Restaurants'))?.[1];

    // Price tiers ($ / $$ / $$$) are plain divs with no id — select by text.
    const priceTierEls = Array.from(mainContainer.querySelectorAll('.flex.justify-center.gap-1 > div')).filter((el) =>
      /^\$+$/.test(el.textContent.trim())
    );
    const activePriceTiers = new Set(); // holds '$', '$$', '$$$'

    priceTierEls.forEach((el) => {
      el.style.userSelect = 'none';
      el.addEventListener('click', () => {
        const tier = el.textContent.trim();
        if (activePriceTiers.has(tier)) {
          activePriceTiers.delete(tier);
          el.classList.remove('bg-black', 'text-white');
        } else {
          activePriceTiers.add(tier);
          el.classList.add('bg-black', 'text-white');
        }
        runFilter();
      });
    });

    // ------------------------------------------
    // 3. HELPERS
    // ------------------------------------------
    function normalize(str) {
      return (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    }

    function priceTierOf(price) {
      if (price < 300) return '$';
      if (price <= 600) return '$$';
      return '$$$';
    }

    // Simple seeded shuffle so a given filter combination always falls back
    // to the same "similar picks" rather than a different random set on
    // every click.
    function seededSample(arr, seedStr, count) {
      let seed = 0;
      for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        seed = (seed * 1103515245 + 12345) >>> 0;
        const j = seed % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy.slice(0, count);
    }

    function isFilterActive() {
      const sortEl = Array.from(sortInputs).find((r) => r.checked);
      const sortActive = sortEl && sortEl.value !== 'relevance';
      const offersActive = Array.from(offerInputs).some((c) => c.checked);
      const cuisineActive = Array.from(cuisineInputs).some((c) => c.checked);
      const quickActive = (ratingsInput && ratingsInput.checked) || (superInput && superInput.checked);
      const priceActive = activePriceTiers.size > 0;
      return sortActive || offersActive || cuisineActive || quickActive || priceActive;
    }

    // ------------------------------------------
    // 4. THE ACTUAL FILTER + SORT LOGIC
    // ------------------------------------------
    function computeResults() {
      let results = [...productsDB];
      const labelParts = [];

      // Cuisines (loose match against product.category, e.g. "fast-food" ~ "Fast Food")
      const checkedCuisines = Array.from(cuisineInputs).filter((c) => c.checked).map((c) => c.value);
      if (checkedCuisines.length) {
        const wanted = checkedCuisines.map(normalize);
        let cuisineMatches = results.filter((p) => {
          const cat = normalize(p.category);
          return wanted.some((w) => cat.includes(w) || w.includes(cat));
        });
        if (cuisineMatches.length === 0) {
          // Nothing matches exactly — fall back to a relevant-ish random sample
          // instead of showing an empty grid.
          cuisineMatches = seededSample(productsDB, checkedCuisines.join(','), 6);
          labelParts.push(`No exact matches for "${checkedCuisines.join(', ')}" — here are some picks you might like`);
        }
        results = cuisineMatches;
      }

      // Ratings 4+
      if (ratingsInput && ratingsInput.checked) {
        results = results.filter((p) => parseFloat(p.rating) >= 4);
      }

      // Super Restaurants (proxy: rating >= 4.5)
      if (superInput && superInput.checked) {
        results = results.filter((p) => parseFloat(p.rating) >= 4.5);
      }

      // Offers
      const checkedOffers = Array.from(offerInputs).filter((c) => c.checked).map((c) => c.value);
      if (checkedOffers.includes('free-delivery')) {
        results = results.filter((p) => /free/i.test(p.deliveryFee || ''));
      }
      if (checkedOffers.includes('deals')) {
        results = results.filter((p) => !!p.originalPrice);
      }
      // 'vouchers' has no matching field in productsDB — treated as a
      // no-op filter (kept selectable, just doesn't narrow results further).

      // Price tiers
      if (activePriceTiers.size > 0) {
        results = results.filter((p) => activePriceTiers.has(priceTierOf(p.price)));
      }

      if (results.length === 0) {
        results = seededSample(productsDB, 'fallback', 6);
        labelParts.push("Nothing matched exactly — here's a similar selection");
      }

      // Sort
      const sortEl = Array.from(sortInputs).find((r) => r.checked);
      const sortValue = sortEl ? sortEl.value : 'relevance';
      if (sortValue === 'top-rated') {
        results = [...results].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
      } else if (sortValue === 'fastest') {
        // No real delivery-time field on products, so approximate using minOrder/deliveryFee text length as a stand-in.
        results = [...results].sort((a, b) => (a.deliveryFee || '').length - (b.deliveryFee || '').length);
      } else if (sortValue === 'distance') {
        // No geo data available — give a stable "as if by distance" shuffle.
        results = seededSample(results, 'distance-' + results.map((p) => p.id).join(','), results.length);
      }

      return { results, note: labelParts.join('. ') };
    }

    // ------------------------------------------
    // 5. RENDER
    // ------------------------------------------
    function cardHTML(p) {
      const oldPriceHtml = p.originalPrice
        ? `<span class="text-xs text-gray-400 line-through ml-1">Rs. ${p.originalPrice}</span>`
        : '';
      return `
        <a href="product-detail.html?id=${p.id}" class="block group">
          <div class="px-1 py-2 hover:shadow-md transition-all duration-200 ease-in-out rounded-2xl">
            <div class="image-wrapper rounded-2xl shadow-sm overflow-hidden relative">
              <img src="${p.image}" alt="${p.name}" class="w-full h-40 object-cover transition-transform duration-200 ease-in-out group-hover:scale-105">
              <button
                class="add-to-cart-btn absolute bottom-2 right-2 bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:bg-pink-700 transition-colors cursor-pointer"
                data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-image="${p.image}" data-old-price="${p.originalPrice || ''}">
                <i class="fa-solid fa-plus text-xs"></i>
              </button>
            </div>
            <div class="mt-2">
              <div class="flex items-center justify-between">
                <h3 class="font-bold text-sm line-clamp-1">${p.name}</h3>
                <span class="text-xs text-gray-600"><i class="fa-solid fa-star text-yellow-500 mr-0.5"></i>${p.rating}</span>
              </div>
              <p class="text-xs text-gray-500 line-clamp-1">${p.restaurant || ''} • ${p.category || ''}</p>
              <p class="text-sm font-semibold mt-1">Rs. ${p.price}${oldPriceHtml}</p>
            </div>
          </div>
        </a>
      `;
    }

    function runFilter() {
      const active = isFilterActive();
      const grid = resultsSection.querySelector('#filterResultsGrid');
      const heading = resultsSection.querySelector('#filterResultsHeading');
      const note = resultsSection.querySelector('#filterResultsNote');

      if (!active) {
        resultsSection.classList.add('hidden');
        originalNodes.forEach((el) => (el.style.display = ''));
        return;
      }

      originalNodes.forEach((el) => (el.style.display = 'none'));
      resultsSection.classList.remove('hidden');

      const { results, note: noteText } = computeResults();
      heading.textContent = `${results.length} result${results.length === 1 ? '' : 's'} found`;
      if (noteText) {
        note.textContent = noteText;
        note.classList.remove('hidden');
      } else {
        note.classList.add('hidden');
      }
      grid.innerHTML = results.map(cardHTML).join('');
    }

    // ------------------------------------------
    // 6. WIRE UP EVENTS
    // ------------------------------------------
    sortInputs.forEach((el) => el.addEventListener('change', runFilter));
    offerInputs.forEach((el) => el.addEventListener('change', runFilter));
    cuisineInputs.forEach((el) => el.addEventListener('change', runFilter));
    if (ratingsInput) ratingsInput.addEventListener('change', runFilter);
    if (superInput) superInput.addEventListener('change', runFilter);

    resultsSection.querySelector('#filterClearBtn').addEventListener('click', () => {
      sortInputs.forEach((el) => (el.checked = el.value === 'relevance'));
      offerInputs.forEach((el) => (el.checked = false));
      cuisineInputs.forEach((el) => (el.checked = false));
      if (ratingsInput) ratingsInput.checked = false;
      if (superInput) superInput.checked = false;
      activePriceTiers.clear();
      priceTierEls.forEach((el) => el.classList.remove('bg-black', 'text-white'));
      runFilter();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();