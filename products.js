document.addEventListener('DOMContentLoaded', async () => {
    // 1. Get query parameters from URL (e.g. plp.php?category=beauty or plp.php?gender=women)
    const urlParams = new URLSearchParams(window.location.search);
    const selectedCategory = urlParams.get('category');
    const selectedGender = urlParams.get('gender');

    let allProducts = [];

    try {
        // 2. Fetch products directly from DummyJSON API (fetching 100 items)
        const response = await fetch('https://dummyjson.com/products?limit=100');
        if (!response.ok) throw new Error('Failed to fetch API data');

        const data = await response.json();
        allProducts = data.products;

        // 3. Filter products by selected category (or display all if category is 'all')
        let filteredProducts = allProducts;
        if (selectedCategory && selectedCategory !== 'all') {
            filteredProducts = allProducts.filter(item =>
                item.category.toLowerCase() === selectedCategory.toLowerCase()
            );
        }

        // Fallback: If no products match the exact category, display the whole list
        if (filteredProducts.length === 0) {
            filteredProducts = allProducts;
        }

        // 4. Update Header & Breadcrumb
        updateHeaders(selectedGender, selectedCategory, filteredProducts.length);

        // 5. Build Dynamic Sidebar Filters (Categories & Brands)
        buildSidebarFilters(allProducts, selectedCategory);

        // 6. Render Product Grid Cards
        renderProductGrid(filteredProducts);

        // 7. Attach Interactive Events (Sorting, Price Slider, Clear)
        initEvents(filteredProducts);

    } catch (error) {
        console.error('Error fetching DummyJSON products:', error);
    }
});

function updateHeaders(gender, category, count) {
    const breadcrumbCategory = document.getElementById('breadcrumb-category');
    const pageTitle = document.getElementById('page-title');
    const productCount = document.getElementById('product-count');

    const formattedCat = category.charAt(0).toUpperCase() + category.slice(1);
    const formattedGender = gender.toUpperCase();

    if (breadcrumbCategory) breadcrumbCategory.textContent = `${formattedGender} / ${formattedCat}`;
    if (pageTitle) pageTitle.textContent = `${formattedCat} Items`;
    if (productCount) productCount.textContent = `- ${count} items`;
}


function buildSidebarFilters(products, activeCategory) {
    // Extract unique categories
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

    // Extract unique brands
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


function renderProductGrid(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = `<p style="padding:20px;">No products found.</p>`;
        return;
    }

    products.forEach(product => {
        // Calculate original price prior to discount
        const originalPrice = (product.price / (1 - (product.discountPercentage / 100))).toFixed(2);

        // Randomly select badge types for visual fidelity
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
                    <span class="current-price">$${product.price}</span>
                    <span class="original-price">$${originalPrice}</span>
                    <span class="discount-percentage">(${Math.round(product.discountPercentage)}% OFF)</span>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function initEvents(productsData) {
    let currentProducts = [...productsData];

    // Price Slider Listener
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');

    if (priceRange && priceValue) {
        priceRange.addEventListener('input', (e) => {
            const maxPrice = parseFloat(e.target.value);
            priceValue.textContent = `$${maxPrice}`;

            const filtered = productsData.filter(p => p.price <= maxPrice);
            renderProductGrid(filtered);
        });
    }

    // Category Change Listener
    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('category-checkbox')) {
            const selectedCat = e.target.value;
            window.location.href = `plp.php?category=${selectedCat}`;
        }
    });

    // Sort By Selector
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            const val = e.target.value;
            let sorted = [...currentProducts];

            if (val === 'low') sorted.sort((a, b) => a.price - b.price);
            if (val === 'high') sorted.sort((a, b) => b.price - a.price);
            if (val === 'rating') sorted.sort((a, b) => b.rating - a.rating);

            renderProductGrid(sorted);
        });
    }
}