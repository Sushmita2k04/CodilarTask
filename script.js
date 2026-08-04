document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation & Hamburger Menu
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navigation = document.querySelector('.navigation');

    if (hamburgerBtn && navigation) {
        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburgerBtn.classList.toggle('is-active');
            navigation.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!navigation.contains(e.target) && !hamburgerBtn.contains(e.target) && navigation.classList.contains('active')) {
                navigation.classList.remove('active');
                hamburgerBtn.classList.remove('is-active');
            }
        });
    }

    // 2. Swiper Carousel Initialization
    if (typeof Swiper !== 'undefined' && document.querySelector('.mySwiper')) {
        new Swiper('.mySwiper', {
            loop: true,
            autoplay: { delay: 3000, disableOnInteraction: false },
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
        });
    }

    // 3. Category Grid Loader
    async function fetchCategories() {
        const categoryContainer = document.getElementById("categoryContainer");
        if (!categoryContainer) return;

        try {
            const res = await fetch("https://dummyjson.com/products?limit=0");
            const { products = [] } = await res.json();
            const categories = [...new Set(products.map(item => item.category))];

            categoryContainer.innerHTML = categories.map(cat => {
                const product = products.find(item => item.category === cat);
                return `
                    <div class="category-card">
                        <img src="${product?.thumbnail || ''}" alt="${cat}">
                        <div class="category-info">
                            <h3 style="text-transform: capitalize;">${cat}</h3>
                            <h4>UP TO ${Math.round(product?.discountPercentage || 0)}% OFF</h4>
                            <p>Shop Now</p>
                        </div>
                    </div>`;
            }).join('');
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    }

    // 4. Mega Menu Builder
    async function loadMegaMenu() {
        const navMenu = document.getElementById("nav-menu");
        if (!navMenu) return;

        try {
            const res = await fetch("./api/megamenu.json");
            const { success, data } = await res.json();

            if (success && Array.isArray(data)) {
                navMenu.innerHTML = data.map(category => `
                    <li class="nav-item nav-${category.slug.toLowerCase()}">
                        <a class="nav-link" href="products.php?gender=${category.slug}">
                            ${category.name} ${category.slug === 'studio' ? '<sup id="sup">NEW</sup>' : ''}
                        </a>
                        <div class="mega-menu">
                            ${(category.sections || []).map(section => `
                                <div class="mega-column">
                                    <h4 class="category-heading">${section.section_name}</h4>
                                    <ul class="mega-item-list">
                                        ${(section.items || []).map(item => `
                                            <li>
                                                <a href="products.php?gender=${category.slug}&category=${item.slug}">${item.name}</a>
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            `).join('')}
                        </div>
                    </li>
                `).join('');
            }
        } catch (error) {
            console.error("Error loading mega menu:", error);
        }
    }

    // 5. Real-Time Search Handler
    const searchInput = document.getElementById('searchInput');
    const resultsContainer = document.getElementById('resultsContainer');
    let debounceTimer;

    async function searchProducts(query) {
        if (!resultsContainer) return;
        const cleanQuery = query.trim().toLowerCase();

        if (!cleanQuery) return (resultsContainer.innerHTML = '');

        try {
            const res = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(cleanQuery)}`);
            const { products = [] } = await res.json();

            const filteredProducts = products.filter(p => p.title.toLowerCase().includes(cleanQuery));

            if (!filteredProducts.length) {
                resultsContainer.innerHTML = '<p>No matching suggestions.</p>';
                return;
            }

            resultsContainer.innerHTML = filteredProducts.map(product => `
                <a href="products.php?search=${encodeURIComponent(product.title)}" class="suggestion-item">
                    <div class="product-card">
                        <div class="suggestion-info">
                            <h4 class="suggestion-title">${product.title}</h4>
                        </div>
                    </div>
                </a>
            `).join('');
        } catch (error) {
            console.error('Error fetching search results:', error);
            resultsContainer.innerHTML = '<p>Failed to load products.</p>';
        }
    }

    searchInput?.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => searchProducts(e.target.value), 300);
    });

    // Initialize Page Load Functions
    fetchCategories();
    loadMegaMenu();
});