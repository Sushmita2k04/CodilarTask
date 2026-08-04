// Global user state loaded from PHP session
let currentWishlist = [], isUserLoggedIn = false;
const USD_TO_INR = 83;

// Category mapping helper
const CATEGORY_MAP = {
    't-shirts': 'mens-shirts', 'casual-shirts': 'mens-shirts', 'formal-shirts': 'mens-shirts',
    'shirts': 'mens-shirts', 'jeans': 'mens-shirts', 'casual-shoes': 'mens-shoes',
    'sports-shoes': 'mens-shoes', 'boots': 'mens-shoes', 'watches': 'mens-watches',
    'heels': 'womens-shoes', 'sandals': 'womens-shoes', 'flats': 'womens-shoes',
    'handbags': 'womens-bags', 'lipstick': 'beauty', 'tops': 'womens-dresses',
    'ethnic-dresses': 'womens-dresses'
};

// API Helper for clean fetch requests
async function apiFetch(url, options = {}) {
    const res = await fetch(url, { credentials: 'same-origin', ...options });
    if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
    return res.json();
}

document.addEventListener("DOMContentLoaded", async () => {
    await initUserSession();//determine whether the user is logged in and load their wishlist.

    if (document.getElementById('wishlist-grid')) {
        if (!isUserLoggedIn) {
            alert("Please log in to view your wishlist.");
            return (window.location.href = "login.php");
        }
        return loadWishlistPage();
    }

    // Main Product Catalog Logic
    const params = new URLSearchParams(window.location.search);//used to read query parameter
    const searchQuery = (params.get('search') || '').trim();
    const selectedGender = params.get('gender') || 'all';
    const selectedCategory = params.get('category') || 'all';
    const targetCategory = CATEGORY_MAP[selectedCategory] || selectedCategory;

    try {
        const apiUrl = searchQuery
            ? `https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery)}`
            : 'https://dummyjson.com/products?limit=100';

        const data = await apiFetch(apiUrl);
        const fetchedProducts = data.products || [];

        const displayProducts = (!searchQuery && selectedCategory !== 'all')
            ? fetchedProducts.filter(p => p.category.toLowerCase() === targetCategory.toLowerCase())
            : fetchedProducts;//decides which product to show

        updateHeaders(searchQuery, selectedGender, selectedCategory, displayProducts.length);//for header update
        buildSidebarFilters(fetchedProducts, targetCategory);//for sidebar filters
        renderProductGrid(displayProducts);//for rendering
        initEvents(fetchedProducts);//called when i click on any checkbox(category/brand/price/sort dropdown)

    } catch (err) {
        console.error('Error loading products:', err);
        const grid = document.getElementById('product-grid');
        if (grid) grid.innerHTML = '<p style="padding:20px; color:red;">Failed to load products. Please try again.</p>';
    }
});

// Fetch user session state
async function initUserSession() {
    try {
        const data = await apiFetch('api/wishlist.php');
        isUserLoggedIn = data.isLoggedIn;//user logged in or not
        currentWishlist = (data.wishlist || []).map(String);
    } catch (err) {
        console.error('Failed to load user wishlist state:', err);
    }
}

// Load wishlist page via concurrent fetching
async function loadWishlistPage() {
    if (!currentWishlist.length) return renderWishlistGrid([]);

    try {
        const products = await Promise.all(
            currentWishlist.map(id => apiFetch(`https://dummyjson.com/products/${id}`))
        );

        const formatted = products.map(p => ({
            id: String(p.id),
            title: p.title,
            brand: p.brand || p.title,
            thumbnail: p.thumbnail,
            stock: p.stock,
            price: Math.round(p.price * USD_TO_INR),
            original_price: Math.round((p.price / (1 - p.discountPercentage / 100)) * USD_TO_INR),
            discount: Math.round(p.discountPercentage)
        }));

        renderWishlistGrid(formatted);
    } catch (err) {
        console.error('Failed to load wishlist product details:', err);
    }
}

// Render Wishlist Grid
function renderWishlistGrid(products) {
    const grid = document.getElementById('wishlist-grid');
    if (!grid) return;

    document.getElementById('item-count')?.replaceChildren(`${products.length} items`);

    if (!products.length) {
        grid.innerHTML = '<p style="padding:20px; font-weight:500;">Your wishlist is currently empty.</p>';
        return;
    }

    grid.innerHTML = products.map(p => {
        const isOutOfStock = p.stock <= 0;
        return `
            <div class="product-card ${isOutOfStock ? 'out-of-stock' : ''}">
                <button class="close-btn" onclick="removeItem('${p.id}')"><i class="fa-solid fa-xmark"></i></button>
                <div class="img-container"><img src="${p.thumbnail}" alt="${p.title}"></div>
                <div class="details-box">
                    <div class="brand-name">${p.brand}</div>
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

// Remove item from Wishlist (Wishlist Page) based on product id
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

// Render Main Shop Product Grid Image ( image,brand,title,price, discount,wishlist)
function renderProductGrid(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    if (!products.length) {
        grid.innerHTML = '<p style="padding:20px; font-weight:500;">No products match your search or selected filters.</p>';
        return;
    }

    grid.innerHTML = products.map(p => {
        const priceINR = Math.round(p.price * USD_TO_INR);
        const origPriceINR = Math.round((p.price / (1 - p.discountPercentage / 100)) * USD_TO_INR);
        const isWishlisted = currentWishlist.includes(String(p.id));

        let badge = p.stock < 10 ? '<span class="tag-badge new">LOW STOCK</span>'
            : p.rating > 4.5 ? '<span class="tag-badge">TOP RATED</span>' : '';

        return `
            <div class="product-card" id="product-${p.id}">
                <div class="image-container">
                    <img src="${p.thumbnail}" alt="${p.title}">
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
                        <span class="original-price">₹${origPriceINR.toLocaleString('en-IN')}</span>
                        <span class="discount-percentage">(${Math.round(p.discountPercentage)}% OFF)</span>
                    </div>
                </div>
            </div>`;
    }).join('');
}

// Toggle Wishlist Handler (Catalog Page)
async function toggleWishlist(productId, btnElement) {
    if (!isUserLoggedIn) {
        alert('Please log in to add items to your wishlist.');
        return (window.location.href = 'login.php');
    }

    const icon = btnElement.querySelector('i');
    const label = btnElement.querySelector('.btn-text');
    const wasWishlisted = icon.classList.contains('fa-solid');

    // Optimistic UI state flip
    const updateUI = (active) => {
        icon.className = active ? 'fa-solid fa-heart active' : 'fa-regular fa-heart';
        btnElement.classList.toggle('active', active);
        if (label) label.textContent = active ? 'WISHLISTED' : 'WISHLIST';
    };

    updateUI(!wasWishlisted); // Flip UI instantly

    await syncWishlist(
        productId,
        null,
        () => updateUI(wasWishlisted) // Revert UI if server sync fails
    );
}

// Update Titles & Breadcrumbs
function updateHeaders(searchQuery, gender, category, count) {
    const capitalize = str => (str && str !== 'all') ? str.charAt(0).toUpperCase() + str.slice(1) : 'All';

    const pageTitle = searchQuery ? `Search results for "${searchQuery}"` : `${capitalize(category)} Items`;
    const breadcrumbText = searchQuery ? `SEARCH / "${searchQuery}"` : `${gender.toUpperCase()} / ${capitalize(category)}`;

    document.getElementById('breadcrumb-category')?.replaceChildren(breadcrumbText);
    document.getElementById('page-title')?.replaceChildren(pageTitle);
    document.getElementById('product-count')?.replaceChildren(`- ${count} items`);
}

// Build Sidebar Filters
function buildSidebarFilters(products, activeCategories = []) {
    const activeSet = new Set(
        (Array.isArray(activeCategories) ? activeCategories : [activeCategories]).map(c => String(c).toLowerCase())
    );

    const catContainer = document.querySelector('.filter-group-categories');
    if (catContainer) {
        const categories = [...new Set(products.map(p => p.category))];
        catContainer.innerHTML = `<h4 class="filter-title">CATEGORIES</h4>` +
            categories.map(cat => {
                const count = products.filter(p => p.category === cat).length;
                const checked = activeSet.has(cat.toLowerCase()) ? 'checked' : '';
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
        const brands = [...new Set(products.map(p => p.brand).filter(Boolean))].slice(0, 8);
        brandContainer.innerHTML = `
            <div class="filter-title-row">
                <h4>BRAND</h4>
                <i class="fa-solid fa-magnifying-glass search-icon"></i>
            </div>` +
            brands.map(b => `
                <label class="checkbox-label">
                    <input type="checkbox" value="${b}" class="brand-checkbox">
                    <span>${b}</span>
                    <span class="count">(${products.filter(p => p.brand === b).length})</span>
                </label>`).join('');
    }
}

// Event Listeners & Interactive Filters
function initEvents(allProducts) {
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    const sortSelect = document.getElementById('sort-select');

    if (priceRange && priceValue) {
        const maxINR = Math.ceil(Math.max(...allProducts.map(p => p.price * USD_TO_INR)) / 1000) * 1000;
        Object.assign(priceRange, { min: 1, max: maxINR, step: 500, value: maxINR });
        priceValue.textContent = `₹${maxINR.toLocaleString('en-IN')}`;
    }

    function applyAllFilters() {
        const checkedCats = Array.from(document.querySelectorAll('.category-checkbox:checked'), cb => cb.value.toLowerCase());
        const checkedBrands = Array.from(document.querySelectorAll('.brand-checkbox:checked'), cb => cb.value.toLowerCase());
        const maxPrice = priceRange ? Number(priceRange.value) : Infinity;

        let filtered = allProducts.filter(p => {
            const matchesCat = !checkedCats.length || checkedCats.includes(p.category.toLowerCase());
            const matchesBrand = !checkedBrands.length || (p.brand && checkedBrands.includes(p.brand.toLowerCase()));
            const matchesPrice = (p.price * USD_TO_INR) <= maxPrice;
            return matchesCat && matchesBrand && matchesPrice;
        });

        if (sortSelect?.value) {
            const sortMap = {
                low: (a, b) => a.price - b.price,
                high: (a, b) => b.price - a.price,
                rating: (a, b) => b.rating - a.rating
            };
            if (sortMap[sortSelect.value]) filtered.sort(sortMap[sortSelect.value]);
        }

        document.getElementById('product-count')?.replaceChildren(`- ${filtered.length} items`);
        renderProductGrid(filtered);
    }

    // Unified Event Listeners
    document.addEventListener('change', (e) => {
        if (e.target.matches('.category-checkbox, .brand-checkbox, #sort-select')) {
            applyAllFilters();
        }
    });

    priceRange?.addEventListener('input', (e) => {
        priceValue.textContent = `₹${Number(e.target.value).toLocaleString('en-IN')}`;
        applyAllFilters();
    });
}