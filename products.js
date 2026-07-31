document.addEventListener("DOMContentLoaded", async () => {
    const USD_TO_INR = 83;
    const urlParams = new URLSearchParams(window.location.search);
    const selectedGender = urlParams.get('gender') || 'all';
    const selectedCategory = urlParams.get('category') || 'all';

    // Map URL slugs to DummyJSON API categories
    const categoryMap = {
        't-shirts': 'mens-shirts', 'casual-shirts': 'mens-shirts', 'formal-shirts': 'mens-shirts',
        'shirts': 'mens-shirts', 'jeans': 'mens-shirts', 'casual-shoes': 'mens-shoes',
        'sports-shoes': 'mens-shoes', 'boots': 'mens-shoes', 'watches': 'mens-watches',
        'dresses': 'womens-dresses', 'tops': 'tops', 'heels': 'womens-shoes',
        'sandals': 'womens-shoes', 'flats': 'womens-shoes', 'handbags': 'womens-bags',
        'lipstick': 'beauty', 'foundation': 'beauty', 'makeup': 'beauty', 'fragrances': 'fragrances'
    };

    try {
        const res = await fetch('https://dummyjson.com/products?limit=100');
        if (!res.ok) throw new Error('Fetch failed');
        const { products: allProducts } = await res.json();

        // Determine active category from URL
        const targetCategory = categoryMap[selectedCategory] || selectedCategory;

        // Initial Filter (Based on initial URL parameter)
        const displayProducts = (selectedCategory !== 'all')
            ? allProducts.filter(p => p.category.toLowerCase() === targetCategory.toLowerCase())
            : allProducts;

        // Render Initial UI
        updateHeaders(selectedGender, selectedCategory, displayProducts.length);
        buildSidebarFilters(allProducts, targetCategory);
        renderProductGrid(displayProducts, USD_TO_INR);

        // Initialize State-Driven Events
        initEvents(allProducts, selectedGender, USD_TO_INR, targetCategory);

    } catch (err) {
        console.error('Error loading products:', err);
    }
});

// Update Titles & Breadcrumbs
function updateHeaders(gender, category, count) {
    const format = str => (str && str !== 'all') ? str.charAt(0).toUpperCase() + str.slice(1) : 'All';

    document.getElementById('breadcrumb-category')?.replaceChildren(`${gender.toUpperCase()} / ${format(category)}`);
    document.getElementById('page-title')?.replaceChildren(`${format(category)} Items`);
    document.getElementById('product-count')?.replaceChildren(`- ${count} items`);
}

// Build Sidebar Filters
function buildSidebarFilters(products, activeCategories = []) {
    // Standardize activeCategories as an array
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

// Render Product Grid
function renderProductGrid(products, rate) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    if (!products.length) {
        grid.innerHTML = '<p style="padding:20px; font-weight:500;">No products match your selected filters.</p>';
        return;
    }

    grid.innerHTML = products.map(p => {
        const priceINR = Math.round(p.price * rate);
        const origPriceINR = Math.round((p.price / (1 - p.discountPercentage / 100)) * rate);

        let badge = '';
        if (p.stock < 10) badge = '<span class="tag-badge new">LOW STOCK</span>';
        else if (p.rating > 4.5) badge = '<span class="tag-badge">TOP RATED</span>';

        return `
            <div class="product-card">
                <div class="image-container">
                    <img src="${p.thumbnail}" alt="${p.title}">
                    ${badge}
                    <div class="rating-badge">
                        <span>${p.rating.toFixed(1)}</span>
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

// Event Listeners & State Master Controller
function initEvents(allProducts, selectedGender, rate) {
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    const sortSelect = document.getElementById('sort-select');

    if (priceRange && priceValue) {
        Object.assign(priceRange, { min: 0, max: 200000, step: 500, value: 200000 });
        priceValue.textContent = '₹2,00,000';
    }

    // Unified Master Filter Function
    function applyAllFilters() {
        // 1. Get checked Categories
        const checkedCategories = Array.from(
            document.querySelectorAll('.category-checkbox:checked')
        ).map(cb => cb.value.toLowerCase());

        // 2. Get checked Brands
        const checkedBrands = Array.from(
            document.querySelectorAll('.brand-checkbox:checked')
        ).map(cb => cb.value.toLowerCase());

        // 3. Get Price Slider Value
        const maxPrice = priceRange ? Number(priceRange.value) : Infinity;

        // Apply filtering pipeline
        let filtered = allProducts.filter(p => {
            const matchesCat = checkedCategories.length === 0 || checkedCategories.includes(p.category.toLowerCase());
            const matchesBrand = checkedBrands.length === 0 || (p.brand && checkedBrands.includes(p.brand.toLowerCase()));
            const matchesPrice = (p.price * rate) <= maxPrice;

            return matchesCat && matchesBrand && matchesPrice;
        });

        // 4. Apply Sorting
        if (sortSelect) {
            const sortKey = sortSelect.value;
            if (sortKey === 'low') filtered.sort((a, b) => a.price - b.price);
            if (sortKey === 'high') filtered.sort((a, b) => b.price - a.price);
            if (sortKey === 'rating') filtered.sort((a, b) => b.rating - a.rating);
        }

        // Update product count in header
        document.getElementById('product-count')?.replaceChildren(`- ${filtered.length} items`);

        // Re-render UI grid
        renderProductGrid(filtered, rate);
    }

    // Listen to Category & Brand Checkbox changes
    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('category-checkbox') || e.target.classList.contains('brand-checkbox')) {
            applyAllFilters();
        }
    });

    // Listen to Price Slider Input
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', (e) => {
            const maxINR = Number(e.target.value);
            priceValue.textContent = `₹${maxINR.toLocaleString('en-IN')}`;
            applyAllFilters();
        });
    }

    // Listen to Sort Selection
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            applyAllFilters();
        });
    }
}