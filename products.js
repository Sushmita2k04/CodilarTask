// Global user state loaded from PHP session
let currentWishlist = [];
let isUserLoggedIn = false;
const USD_TO_INR = 83;

// Category Mapping Helper
const CATEGORY_MAP = {
    't-shirts': 'mens-shirts',
    'casual-shirts': 'mens-shirts',
    'formal-shirts': 'mens-shirts',
    'shirts': 'mens-shirts',
    'jeans': 'mens-shirts',
    'casual-shoes': 'mens-shoes',
    'sports-shoes': 'mens-shoes',
    'boots': 'mens-shoes',
    'watches': 'mens-watches',
    'heels': 'womens-shoes',
    'sandals': 'womens-shoes',
    'flats': 'womens-shoes',
    'handbags': 'womens-bags',
    'lipstick': 'beauty',
    'tops': 'womens-dresses',
    'dresses': 'womens-dresses',
    'ethnic-dresses': 'womens-dresses'
};

// API Helper for clean fetch requests
async function apiFetch(url, options = {}) {
    const res = await fetch(url, { credentials: 'same-origin', ...options });
    if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
    return res.json();
}

document.addEventListener("DOMContentLoaded", async () => {
    await initUserSession();

    // Router: Wishlist Page
    if (document.getElementById('wishlist-grid')) {
        if (!isUserLoggedIn) {
            alert("Please log in to view your wishlist.");
            return (window.location.href = "login.php");
        }
        return loadWishlistPage();
    }

    // Router: Main Product Catalog Page
    const params = new URLSearchParams(window.location.search);
    const searchQuery = (params.get('search') || '').trim();
    const selectedGender = params.get('gender') || 'all';
    const rawCategory = params.get('category') || 'all';
    const targetCategory = CATEGORY_MAP[rawCategory.toLowerCase()] || rawCategory.toLowerCase();

    try {
        const apiUrl = searchQuery
            ? `https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery)}`
            : 'https://dummyjson.com/products?limit=100';

        const data = await apiFetch(apiUrl);
        const fetchedProducts = data.products || [];

        // Determine base display products based on search vs URL category
        let displayProducts = fetchedProducts;
        if (!searchQuery && targetCategory !== 'all') {
            displayProducts = fetchedProducts.filter(
                p => p.category && p.category.toLowerCase() === targetCategory
            );
        }

        updateHeaders(searchQuery, selectedGender, targetCategory, displayProducts.length);
        buildSidebarFilters(fetchedProducts, targetCategory, searchQuery);
        renderProductGrid(displayProducts);
        initEvents(fetchedProducts, displayProducts);

    } catch (err) {
        console.error('Error loading products:', err);
        const grid = document.getElementById('product-grid');
        if (grid) {
            grid.innerHTML = '<p style="padding:20px; color:red;">Failed to load products. Please try again later.</p>';
        }
    }
});

// Fetch user session state
async function initUserSession() {
    try {
        const data = await apiFetch('api/wishlist.php');
        isUserLoggedIn = Boolean(data.isLoggedIn);
        currentWishlist = (data.wishlist || []).map(String);
    } catch (err) {
        console.error('Failed to load user wishlist state:', err);
    }
}

// Load Wishlist Page products concurrently
async function loadWishlistPage() {
    if (!currentWishlist.length) return renderWishlistGrid([]);

    try {
        const products = await Promise.all(
            currentWishlist.map(id =>
                apiFetch(`https://dummyjson.com/products/${id}`).catch(() => null)
            )
        );

        const validProducts = products.filter(Boolean);

        const formatted = validProducts.map(p => {
            const discount = Math.round(p.discountPercentage || 0);
            const priceINR = Math.round(p.price * USD_TO_INR);
            const origPriceINR = discount > 0
                ? Math.round((p.price / (1 - discount / 100)) * USD_TO_INR)
                : null;

            return {
                id: String(p.id),
                title: p.title,
                brand: p.brand || 'Generic',
                thumbnail: p.thumbnail,
                stock: p.stock || 0,
                price: priceINR,
                original_price: origPriceINR,
                discount: discount
            };
        });

        renderWishlistGrid(formatted);
    } catch (err) {
        console.error('Failed to load wishlist product details:', err);
    }
}

// Render Wishlist Grid
function renderWishlistGrid(products) {
    const grid = document.getElementById('wishlist-grid');
    if (!grid) return;

    const itemCountEl = document.getElementById('item-count');
    if (itemCountEl) itemCountEl.textContent = `${products.length} items`;

    if (!products.length) {
        grid.innerHTML = '<p style="padding:20px; font-weight:500;">Your wishlist is currently empty.</p>';
        return;
    }

    grid.innerHTML = products.map(p => {
        const isOutOfStock = p.stock <= 0;
        return `
            <div class="product-card ${isOutOfStock ? 'out-of-stock' : ''}">
                <button class="close-btn" onclick="removeItem('${p.id}')" aria-label="Remove item">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <div class="img-container">
                    <img src="${p.thumbnail}" alt="${p.title}">
                </div>
                <div class="details-box">
                    <div class="brand-name">${p.brand}</div>
                    <div class="product-title" style="font-size: 13px; color: #555;">${p.title}</div>
                    ${isOutOfStock ? '<div class="stock-tag">OUT OF STOCK</div>' : ''}
                    <div class="price-box">
                        Rs. ${p.price.toLocaleString('en-IN')}
                        ${p.original_price ? `<span class="original">Rs. ${p.original_price.toLocaleString('en-IN')}</span>` : ''}
                        ${p.discount ? `<span class="discount">(${p.discount}% OFF)</span>` : ''}
                    </div>
                </div>
                <button class="action-btn">${isOutOfStock ? 'SHOW SIMILAR' : 'MOVE TO BAG'}</button>
            </div>`;
    }).join('');
}

// Remove item from Wishlist Page
async function removeItem(productId) {
    if (!isUserLoggedIn) return;
    await syncWishlist(productId, () => loadWishlistPage());
}

// Core API Sync logic for Wishlist operations
async function syncWishlist(productId, onSuccess, onError) {
    try {
        const data = await apiFetch('api/wishlist.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId: String(productId) })
        });

        if (data.success) {
            currentWishlist = (data.wishlist || []).map(String);
            if (onSuccess) onSuccess(data);
        } else {
            throw new Error(data.message || 'Unauthorized');
        }
    } catch (error) {
        console.error('Wishlist operation failed:', error);
        if (onError) onError(error);
        else alert('Action failed. Please make sure you are logged in.');
    }
}

// Render Main Shop Product Grid
function renderProductGrid(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    if (!products.length) {
        grid.innerHTML = '<p style="padding:20px; font-weight:500;">No products match your search or selected filters.</p>';
        return;
    }

    grid.innerHTML = products.map(p => {
        const discount = Math.round(p.discountPercentage || 0);
        const priceINR = Math.round(p.price * USD_TO_INR);
        const origPriceINR = discount > 0
            ? Math.round((p.price / (1 - discount / 100)) * USD_TO_INR)
            : null;

        const isWishlisted = currentWishlist.includes(String(p.id));

        let badge = p.stock < 10
            ? '<span class="tag-badge new">LOW STOCK</span>'
            : (p.rating > 4.5 ? '<span class="tag-badge">TOP RATED</span>' : '');

        return `
            <div class="product-card" id="product-${p.id}">
                <div class="image-container">
                    <img src="${p.thumbnail}" alt="${p.title}" loading="lazy">
                    ${badge}
                    <div class="hover-overlay">
                        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${p.id}', this)">
                            <i class="${isWishlisted ? 'fa-solid fa-heart active' : 'fa-regular fa-heart'}"></i>
                            <span class="btn-text">${isWishlisted ? 'WISHLISTED' : 'WISHLIST'}</span>
                        </button>
                    </div>
                    <div class="rating-badge">
                        <span>${p.rating ? p.rating.toFixed(1) : '4.0'}</span>
                        <i class="fa-solid fa-star"></i>
                        <span class="rating-separator">|</span>
                        <span>${p.reviews ? p.reviews.length * 12 : 15}</span>
                    </div>
                </div>
                <div class="product-details">
                    <h3 class="brand-name">${p.brand || 'Generic'}</h3>
                    <p class="product-title">${p.title}</p>
                    <div class="price-row">
                        <span class="current-price">₹${priceINR.toLocaleString('en-IN')}</span>
                        ${origPriceINR ? `<span class="original-price">₹${origPriceINR.toLocaleString('en-IN')}</span>` : ''}
                        ${discount > 0 ? `<span class="discount-percentage">(${discount}% OFF)</span>` : ''}
                    </div>
                </div>
            </div>`;
    }).join('');
}

// Toggle Wishlist Handler
async function toggleWishlist(productId, btnElement) {
    if (!isUserLoggedIn) {
        alert('Please log in to add items to your wishlist.');
        return (window.location.href = 'login.php');
    }

    const icon = btnElement.querySelector('i');
    const label = btnElement.querySelector('.btn-text');
    const wasWishlisted = currentWishlist.includes(String(productId));

    const updateUI = (active) => {
        icon.className = active ? 'fa-solid fa-heart active' : 'fa-regular fa-heart';
        btnElement.classList.toggle('active', active);
        if (label) label.textContent = active ? 'WISHLISTED' : 'WISHLIST';
    };

    updateUI(!wasWishlisted);

    await syncWishlist(
        productId,
        null,
        () => updateUI(wasWishlisted)
    );
}

// Window scope binding for inline click compatibility
window.toggleWishlist = toggleWishlist;
window.removeItem = removeItem;

// Update Titles & Breadcrumbs
function updateHeaders(searchQuery, gender, category, count) {
    const capitalize = str => (str && str !== 'all') ? str.charAt(0).toUpperCase() + str.slice(1) : 'All';

    const pageTitle = searchQuery ? `Search results for "${searchQuery}"` : `${capitalize(category)} Items`;
    const breadcrumbText = searchQuery ? `SEARCH / "${searchQuery}"` : `${gender.toUpperCase()} / ${capitalize(category)}`;

    const bEl = document.getElementById('breadcrumb-category');
    const tEl = document.getElementById('page-title');
    const cEl = document.getElementById('product-count');

    if (bEl) bEl.textContent = breadcrumbText;
    if (tEl) tEl.textContent = pageTitle;
    if (cEl) cEl.textContent = `- ${count} items`;
}

// Build Sidebar Filters
function buildSidebarFilters(products, activeCategory = 'all', searchQuery = '') {
    const catContainer = document.querySelector('.filter-group-categories');
    if (catContainer) {
        const categories = [...new Set(products.map(p => p.category).filter(Boolean))];
        catContainer.innerHTML = `<h4 class="filter-title">CATEGORIES</h4>` +
            categories.map(cat => {
                const count = products.filter(p => p.category === cat).length;
                const checked = (!searchQuery && activeCategory.toLowerCase() === cat.toLowerCase()) ? 'checked' : '';
                return `
                    <label class="checkbox-label">
                        <input type="checkbox" value="${cat}" ${checked} class="category-checkbox">
                        <span>${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                        <span class="count">(${count})</span>
                    </label>`;
            }).join('');
    }

    const brandContainer = document.querySelector('.filter-group-brands');
    if (brandContainer) {
        const brands = [...new Set(products.map(p => p.brand).filter(Boolean))].slice(0, 10);
        brandContainer.innerHTML = `
            <div class="filter-title-row">
                <h4>BRAND</h4>
            </div>` +
            brands.map(b => `
                <label class="checkbox-label">
                    <input type="checkbox" value="${b}" class="brand-checkbox">
                    <span>${b}</span>
                    <span class="count">(${products.filter(p => p.brand === b).length})</span>
                </label>`).join('');
    }
}

// Dual Slider Events & Filtering Logic
function initEvents(allProducts, initialDisplayedProducts) {
    const minRange = document.getElementById('price-min-range');
    const maxRange = document.getElementById('price-max-range');
    const minValueEl = document.getElementById('price-min-value');
    const maxValueEl = document.getElementById('price-max-value');
    const sortSelect = document.getElementById('sort-select');

    // Dynamically calculate dynamic max price in INR
    if (allProducts.length > 0 && minRange && maxRange) {
        const highestPrice = Math.max(...allProducts.map(p => p.price * USD_TO_INR));
        const maxINR = isFinite(highestPrice) ? Math.ceil(highestPrice / 1000) * 1000 : 10000;

        minRange.min = 0;
        minRange.max = maxINR;
        minRange.value = 0;

        maxRange.min = 0;
        maxRange.max = maxINR;
        maxRange.value = maxINR;

        if (minValueEl) minValueEl.textContent = `₹0`;
        if (maxValueEl) maxValueEl.textContent = `₹${maxINR.toLocaleString('en-IN')}`;
    }

    function applyAllFilters() {
        const checkedCats = Array.from(document.querySelectorAll('.category-checkbox:checked'), cb => cb.value.toLowerCase());
        const checkedBrands = Array.from(document.querySelectorAll('.brand-checkbox:checked'), cb => cb.value.toLowerCase());

        // Extract Min & Max Range Values
        const minPrice = minRange ? Number(minRange.value) : 0;
        const maxPrice = maxRange ? Number(maxRange.value) : Infinity;

        let filtered = allProducts.filter(p => {
            const priceINR = p.price * USD_TO_INR;

            const matchesCat = !checkedCats.length || (p.category && checkedCats.includes(p.category.toLowerCase()));
            const matchesBrand = !checkedBrands.length || (p.brand && checkedBrands.includes(p.brand.toLowerCase()));

            // Check if product price falls within [minPrice, maxPrice]
            const matchesPrice = priceINR >= minPrice && priceINR <= maxPrice;

            return matchesCat && matchesBrand && matchesPrice;
        });

        if (sortSelect?.value) {
            const sortMap = {
                low: (a, b) => (a.price * USD_TO_INR) - (b.price * USD_TO_INR),
                high: (a, b) => (b.price * USD_TO_INR) - (a.price * USD_TO_INR),
                rating: (a, b) => (b.rating || 0) - (a.rating || 0)
            };
            if (sortMap[sortSelect.value]) filtered.sort(sortMap[sortSelect.value]);
        }

        const countEl = document.getElementById('product-count');
        if (countEl) countEl.textContent = `- ${filtered.length} items`;

        renderProductGrid(filtered);
    }

    // Min Range Input Listener
    minRange?.addEventListener('input', (e) => {
        let minVal = Number(e.target.value);
        let maxVal = Number(maxRange.value);

        if (minVal > maxVal) {
            minRange.value = maxVal;
            minVal = maxVal;
        }

        if (minValueEl) minValueEl.textContent = `₹${minVal.toLocaleString('en-IN')}`;
        applyAllFilters();
    });

    // Max Range Input Listener
    maxRange?.addEventListener('input', (e) => {
        let maxVal = Number(e.target.value);
        let minVal = Number(minRange.value);

        if (maxVal < minVal) {
            maxRange.value = minVal;
            maxVal = minVal;
        }

        if (maxValueEl) maxValueEl.textContent = `₹${maxVal.toLocaleString('en-IN')}`;
        applyAllFilters();
    });

    document.addEventListener('change', (e) => {
        if (e.target.matches('.category-checkbox, .brand-checkbox, #sort-select')) {
            applyAllFilters();
        }
    });
}