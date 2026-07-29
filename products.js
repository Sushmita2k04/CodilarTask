document.addEventListener('DOMContentLoaded', async () => {
    // 1. Get query parameters from URL safely
    const urlParams = new URLSearchParams(window.location.search);
    const selectedGender = urlParams.get('gender') || 'all';
    const selectedCategory = urlParams.get('category') || 'all';

    // 2. USD to INR Exchange Rate
    const USD_TO_INR = 83;

    // 3. Map URL slugs to DummyJSON API categories
    const categoryMap = {
        "t-shirts": "mens-shirts",
        "casual-shirts": "mens-shirts",
        "formal-shirts": "mens-shirts",
        "shirts": "mens-shirts",
        "jeans": "mens-shirts",
        "casual-shoes": "mens-shoes",
        "sports-shoes": "mens-shoes",
        "boots": "mens-shoes",
        "watches": "mens-watches",
        "dresses": "womens-dresses",
        "tops": "tops",
        "heels": "womens-shoes",
        "sandals": "womens-shoes",
        "flats": "womens-shoes",
        "handbags": "womens-bags",
        "lipstick": "beauty",
        "foundation": "beauty",
        "makeup": "beauty",
        "fragrances": "fragrances"
    };

    try {
        // 4. Fetch products directly from DummyJSON API
        const response = await fetch('https://dummyjson.com/products?limit=100');
        if (!response.ok) throw new Error('Failed to fetch API data');

        const data = await response.json();
        const allProducts = data.products || [];

        // 5. Filter products by selected category
        let filteredProducts = allProducts;
        if (selectedCategory && selectedCategory.toLowerCase() !== "all") {
            const apiCategory = categoryMap[selectedCategory] || selectedCategory;
            filteredProducts = allProducts.filter(product =>
                product.category.toLowerCase() === apiCategory.toLowerCase()
            );
        }

        // Fallback: If no products match, fall back to all products
        if (filteredProducts.length === 0) {
            filteredProducts = allProducts;
        }

        // 6. Render Page Elements
        updateHeaders(selectedGender, selectedCategory, filteredProducts.length);
        buildSidebarFilters(allProducts, selectedCategory);
        renderProductGrid(filteredProducts, USD_TO_INR);

        // 7. Attach Event Listeners
        initEvents(filteredProducts, selectedGender, USD_TO_INR);

    } catch (error) {
        console.error('Error fetching DummyJSON products:', error);
    }
});

// Update Header Titles and Breadcrumb safely
function updateHeaders(gender, category, count) {
    const breadcrumbCategory = document.getElementById('breadcrumb-category');
    const pageTitle = document.getElementById('page-title');
    const productCount = document.getElementById('product-count');

    const formattedCat = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All';
    const formattedGender = gender ? gender.toUpperCase() : 'ALL';

    if (breadcrumbCategory) breadcrumbCategory.textContent = `${formattedGender} / ${formattedCat}`;
    if (pageTitle) pageTitle.textContent = `${formattedCat} Items`;
    if (productCount) productCount.textContent = `- ${count} items`;
}

// Build Dynamic Sidebar Checkbox Groups
function buildSidebarFilters(products, activeCategory) {
    // Categories Group
    const categoriesContainer = document.querySelector('.filter-group-categories');
    if (categoriesContainer) {
        const categories = [...new Set(products.map(p => p.category))];
        let catHTML = `<h4 class="filter-title">CATEGORIES</h4>`;

        categories.forEach(cat => {
            const count = products.filter(p => p.category === cat).length;
            const isChecked = cat.toLowerCase() === activeCategory.toLowerCase() ? 'checked' : '';
            catHTML += `
                <label class="checkbox-label">
                    <input type="checkbox" value="${cat}" ${isChecked} class="category-checkbox">
                    <span>${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                    <span class="count">(${count})</span>
                </label>
            `;
        });
        categoriesContainer.innerHTML = catHTML;
    }

    // Brands Group
    const brandsContainer = document.querySelector('.filter-group-brands');
    if (brandsContainer) {
        const brands = [...new Set(products.map(p => p.brand).filter(Boolean))].slice(0, 8);
        let brandHTML = `
            <div class="filter-title-row">
                <h4>BRAND</h4>
                <i class="fa-solid fa-magnifying-glass search-icon"></i>
            </div>
        `;

        brands.forEach(b => {
            const count = products.filter(p => p.brand === b).length;
            brandHTML += `
                <label class="checkbox-label">
                    <input type="checkbox" value="${b}" class="brand-checkbox">
                    <span>${b}</span>
                    <span class="count">(${count})</span>
                </label>
            `;
        });
        brandsContainer.innerHTML = brandHTML;
    }
}

// Render Product Cards Grid (With USD to INR Conversion)
function renderProductGrid(products, rate) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = `<p style="padding:20px;">No products found.</p>`;
        return;
    }

    products.forEach(product => {
        // Convert prices to INR Rupees
        const priceINR = Math.round(product.price * rate);
        const originalPriceUSD = product.price / (1 - (product.discountPercentage / 100));
        const originalPriceINR = Math.round(originalPriceUSD * rate);

        let badgeHTML = '';
        if (product.stock < 10) {
            badgeHTML = `<span class="tag-badge new">LOW STOCK</span>`;
        } else if (product.rating > 4.5) {
            badgeHTML = `<span class="tag-badge">TOP RATED</span>`;
        }

        const reviewCount = product.reviews ? product.reviews.length * 12 : 15;

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="image-container">
                <img src="${product.thumbnail}" alt="${product.title}">
                ${badgeHTML}
                <div class="rating-badge">
                    <span>${product.rating.toFixed(1)}</span>
                    <i class="fa-solid fa-star"></i>
                    <span class="rating-separator">|</span>
                    <span>${reviewCount}</span>
                </div>
            </div>
            <div class="product-details">
                <h3 class="brand-name">${product.brand || 'Generic'}</h3>
                <p class="product-title">${product.title}</p>
                <div class="price-row">
                    <span class="current-price">₹${priceINR.toLocaleString('en-IN')}</span>
                    <span class="original-price">₹${originalPriceINR.toLocaleString('en-IN')}</span>
                    <span class="discount-percentage">(${Math.round(product.discountPercentage)}% OFF)</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Attach Event Listeners
function initEvents(productsData, selectedGender, rate) {
    let currentProducts = [...productsData];

    // Price Slider Listener (in Rupees)
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');

    if (priceRange && priceValue) {
        // Set range inputs in INR (0 to 5,00,000 INR)
        priceRange.min = 0;
        priceRange.max = 500000;
        priceRange.step = 500;
        priceRange.value = 500000;
        priceValue.textContent = `₹5,00,000`;

        priceRange.addEventListener('input', (e) => {
            const maxPriceINR = parseFloat(e.target.value);
            priceValue.textContent = `₹${maxPriceINR.toLocaleString('en-IN')}`;

            // Convert back to USD to filter original API product objects
            const maxPriceUSD = maxPriceINR / rate;
            const filtered = productsData.filter(p => p.price <= maxPriceUSD);
            renderProductGrid(filtered, rate);
        });
    }

    // Category Change Listener (Redirects with updated query parameter)
    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('category-checkbox')) {
            const selectedCat = e.target.value;
            window.location.href = `products.php?gender=${encodeURIComponent(selectedGender)}&category=${encodeURIComponent(selectedCat)}`;
        }
    });

    // Sort By Selector Listener
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            const val = e.target.value;
            let sorted = [...currentProducts];

            if (val === 'low') sorted.sort((a, b) => a.price - b.price);
            if (val === 'high') sorted.sort((a, b) => b.price - a.price);
            if (val === 'rating') sorted.sort((a, b) => b.rating - a.rating);

            renderProductGrid(sorted, rate);
        });
    }
} s