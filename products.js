// Global user wishlist state loaded from PHP session
let currentWishlist = [];
let isUserLoggedIn = false;

document.addEventListener("DOMContentLoaded", async () => {
    const USD_TO_INR = 83;

    // 1. Fetch user auth status & wishlist state from PHP first
    await initUserSession();

    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search') || '';
    const selectedGender = urlParams.get('gender') || 'all';
    const selectedCategory = urlParams.get('category') || 'all';

    // Map URL slugs to DummyJSON API categories
    const categoryMap = {
        't-shirts': 'mens-shirts', 'casual-shirts': 'mens-shirts', 'formal-shirts': 'mens-shirts',
        'shirts': 'mens-shirts', 'jeans': 'mens-shirts', 'casual-shoes': 'mens-shoes',
        'sports-shoes': 'mens-shoes', 'boots': 'mens-shoes', 'watches': 'mens-watches',
        'heels': 'womens-shoes',
        'sandals': 'womens-shoes', 'flats': 'womens-shoes', 'handbags': 'womens-bags',
        'lipstick': 'beauty',
        'tops': 'womens-dresses', 'ethnic-dresses': 'womens-dresses'
    };

    try {
        let apiUrl = 'https://dummyjson.com/products?limit=100';

        // Fetch using search endpoint if query exists, otherwise load default batch
        if (searchQuery.trim()) {
            apiUrl = `https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery.trim())}`;
        }

        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error('Fetch failed');
        const data = await res.json();
        const fetchedProducts = data.products || [];

        // Determine active category from URL mapping
        const targetCategory = categoryMap[selectedCategory] || selectedCategory;

        // Filter products locally if category parameter was passed without a search query
        let displayProducts = fetchedProducts;
        if (!searchQuery && selectedCategory !== 'all') {
            displayProducts = fetchedProducts.filter(p => p.category.toLowerCase() === targetCategory.toLowerCase());
        }

        // Render Initial UI & Header Text
        updateHeaders(searchQuery, selectedGender, selectedCategory, displayProducts.length);
        buildSidebarFilters(fetchedProducts, targetCategory);
        renderProductGrid(displayProducts, USD_TO_INR);

        // Initialize State-Driven Events & Interactive Filters
        initEvents(fetchedProducts, selectedGender, USD_TO_INR);

    } catch (err) {
        console.error('Error loading products:', err);
        const grid = document.getElementById('product-grid');
        if (grid) grid.innerHTML = '<p style="padding:20px; color:red;">Failed to load products. Please try again.</p>';
    }
});

// Update Titles & Breadcrumbs
function updateHeaders(searchQuery, gender, category, count) {
    const format = str => (str && str !== 'all') ? str.charAt(0).toUpperCase() + str.slice(1) : 'All';

    const pageTitle = searchQuery
        ? `Search results for "${searchQuery}"`
        : `${format(category)} Items`;

    const breadcrumbText = searchQuery
        ? `SEARCH / "${searchQuery}"`
        : `${gender.toUpperCase()} / ${format(category)}`;

    document.getElementById('breadcrumb-category')?.replaceChildren(breadcrumbText);
    document.getElementById('page-title')?.replaceChildren(pageTitle);
    document.getElementById('product-count')?.replaceChildren(`- ${count} items`);
}

// Build Sidebar Filters Dynamically
function buildSidebarFilters(products, activeCategories = []) {
    const activeArray = Array.isArray(activeCategories)
        ? activeCategories.map(c => String(c).toLowerCase())
        : [String(activeCategories).toLowerCase()];

    // Render Categories
    const catContainer = document.querySelector('.filter-group-categories');
    if (catContainer) {
        const categories = [...new Set(products.map(p => p.category))];

        catContainer.innerHTML = `
            <h4 class="filter-title">CATEGORIES</h4>
            ${categories.map(cat => {
            const count = products.filter(p => p.category === cat).length;
            const checked = activeArray.includes(cat.toLowerCase()) ? 'checked' : '';
            return `
                    <label class="checkbox-label">
                        <input type="checkbox" value="${cat}" ${checked} class="category-checkbox">
                        <span>${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                        <span class="count">(${count})</span>
                    </label>`;
        }).join('')}
        `;
    }

    // Render Brands
    const brandContainer = document.querySelector('.filter-group-brands');
    if (brandContainer) {
        const brands = [...new Set(products.map(p => p.brand).filter(Boolean))].slice(0, 8);
        brandContainer.innerHTML = `
            <div class="filter-title-row">
                <h4>BRAND</h4>
                <i class="fa-solid fa-magnifying-glass search-icon"></i>
            </div>
            ${brands.map(b => `
                <label class="checkbox-label">
                    <input type="checkbox" value="${b}" class="brand-checkbox">
                    <span>${b}</span>
                    <span class="count">(${products.filter(p => p.brand === b).length})</span>
                </label>`).join('')}
        `;
    }
}

// Fetch current user wishlist on page init
async function initUserSession() {
    try {
        const res = await fetch('api/wishlist.php', {
            method: 'GET',
            credentials: 'same-origin'
        });
        const data = await res.json();

        isUserLoggedIn = data.isLoggedIn;
        currentWishlist = data.wishlist || [];
    } catch (err) {
        console.error('Failed to load user wishlist state:', err);
    }
}

// Render Product Grid
function renderProductGrid(products, rate) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    if (!products.length) {
        grid.innerHTML = '<p style="padding:20px; font-weight:500; ">No products match your search or selected filters.</p>';
        return;
    }

    grid.innerHTML = products.map(p => {
        const priceINR = Math.round(p.price * rate);
        const origPriceINR = Math.round((p.price / (1 - p.discountPercentage / 100)) * rate);

        let badge = '';
        if (p.stock < 10) badge = '<span class="tag-badge new">LOW STOCK</span>';
        else if (p.rating > 4.5) badge = '<span class="tag-badge">TOP RATED</span>';

        const isWishlisted = currentWishlist.includes(String(p.id));
        const heartClass = isWishlisted ? 'fa-solid fa-heart active' : 'fa-regular fa-heart';
        const buttonText = isWishlisted ? 'WISHLISTED' : 'WISHLIST';

        return `
            <div class="product-card" id="product-${p.id}">
                <div class="image-container">
                    <img src="${p.thumbnail}" alt="${p.title}">
                    ${badge}
                    
                    <div class="hover-overlay">
                        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${p.id}', this)">
                            <i class="${heartClass}"></i> <span class="btn-text">${buttonText}</span>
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
                        <span class="original-price">₹${origPriceINR.toLocaleString('en-IN')}</span>
                        <span class="discount-percentage">(${Math.round(p.discountPercentage)}% OFF)</span>
                    </div>
                </div>
            </div>`;
    }).join('');
}

// Toggle Wishlist Handler
async function toggleWishlist(productId, btnElement) {
    if (!isUserLoggedIn) {
        alert('Please log in to add items to your wishlist.');
        window.location.href = 'login.php';
        return;
    }

    const icon = btnElement.querySelector('i');
    const label = btnElement.querySelector('.btn-text');
    const isCurrentlyWishlisted = icon.classList.contains('fa-solid');

    // Optimistic UI Update
    if (isCurrentlyWishlisted) {
        icon.className = 'fa-regular fa-heart';
        btnElement.classList.remove('active');
        if (label) label.textContent = 'WISHLIST';
    } else {
        icon.className = 'fa-solid fa-heart active';
        btnElement.classList.add('active');
        if (label) label.textContent = 'WISHLISTED';
    }

    try {
        const response = await fetch('api/wishlist.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'same-origin',
            body: JSON.stringify({ productId: productId })
        });

        const data = await response.json();

        if (!data.success && (data.redirect || data.message === 'Unauthorized')) {
            alert('Please log in to add items to your wishlist.');
            window.location.href = 'login.php';
            return;
        }

        if (data.success) {
            currentWishlist = data.wishlist;
        } else {
            throw new Error(data.message || 'Wishlist update failed');
        }

    } catch (error) {
        console.error('Wishlist sync failed:', error);
        // Revert UI on failure
        if (isCurrentlyWishlisted) {
            icon.className = 'fa-solid fa-heart active';
            btnElement.classList.add('active');
            if (label) label.textContent = 'WISHLISTED';
        } else {
            icon.className = 'fa-regular fa-heart';
            btnElement.classList.remove('active');
            if (label) label.textContent = 'WISHLIST';
        }
    }
}

// Event Listeners & State Master Controller
function initEvents(allProducts, selectedGender, rate) {
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    const sortSelect = document.getElementById('sort-select');

    if (priceRange && priceValue) {
        // Calculate max INR price dynamically based on actual fetched dataset
        const maxProductPriceINR = Math.max(...allProducts.map(p => Math.round(p.price * rate)));
        const roundedMax = Math.ceil(maxProductPriceINR / 1000) * 1000;

        Object.assign(priceRange, { min: 1, max: roundedMax, step: 500, value: roundedMax });
        priceValue.textContent = `₹${roundedMax.toLocaleString('en-IN')}`;
    }

    function applyAllFilters() {
        const checkedCategories = Array.from(
            document.querySelectorAll('.category-checkbox:checked')
        ).map(cb => cb.value.toLowerCase());

        const checkedBrands = Array.from(
            document.querySelectorAll('.brand-checkbox:checked')
        ).map(cb => cb.value.toLowerCase());

        const maxPrice = priceRange ? Number(priceRange.value) : Infinity;

        let filtered = allProducts.filter(p => {
            const matchesCat = checkedCategories.length === 0 || checkedCategories.includes(p.category.toLowerCase());
            const matchesBrand = checkedBrands.length === 0 || (p.brand && checkedBrands.includes(p.brand.toLowerCase()));
            const matchesPrice = (p.price * rate) <= maxPrice;

            return matchesCat && matchesBrand && matchesPrice;
        });

        if (sortSelect) {
            const sortKey = sortSelect.value;
            if (sortKey === 'low') filtered.sort((a, b) => a.price - b.price);
            if (sortKey === 'high') filtered.sort((a, b) => b.price - a.price);
            if (sortKey === 'rating') filtered.sort((a, b) => b.rating - a.rating);
        }

        document.getElementById('product-count')?.replaceChildren(`- ${filtered.length} items`);
        renderProductGrid(filtered, rate);
    }
    //checks if something is checked or/not is checked then updates through bubbling to the dom and updating 

    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('category-checkbox') || e.target.classList.contains('brand-checkbox')) {
            applyAllFilters();
        }
    });

    if (priceRange && priceValue) {
        priceRange.addEventListener('input', (e) => {
            const maxINR = Number(e.target.value);
            priceValue.textContent = `₹${maxINR.toLocaleString('en-IN')}`;
            applyAllFilters();
            //toLocaleString('en-IN) method is being use to format the number into indian price standard
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            applyAllFilters();
        });
    }
}