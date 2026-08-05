document.addEventListener("DOMContentLoaded", () => {

    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navigation = document.querySelector('.navigation');

    if (hamburgerBtn && navigation) {
        hamburgerBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            hamburgerBtn.classList.toggle('is-active');
            navigation.classList.toggle('active');
        });

        document.addEventListener('click', (event) => {
            const isClickInsideNav = navigation.contains(event.target);
            const isClickOnBtn = hamburgerBtn.contains(event.target);

            if (!isClickInsideNav && !isClickOnBtn && navigation.classList.contains('active')) {
                navigation.classList.remove('active');
                hamburgerBtn.classList.remove('is-active');
            }
        });
    }

    // 2. Swiper Carousel Initialization
    if (typeof Swiper !== 'undefined' && document.querySelector('.mySwiper')) {
        new Swiper('.mySwiper', {
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });
    }

    // 3. Category Grid Loader
    const categoryContainer = document.getElementById("categoryContainer");

    async function fetchCategories() {
        if (!categoryContainer) return;

        try {
            const response = await fetch("https://dummyjson.com/products?limit=0");
            const data = await response.json();
            const products = data.products;

            const categories = [...new Set(products.map(item => item.category))];

            categoryContainer.innerHTML = categories.map(currentCategory => {
                const product = products.find(item => item.category === currentCategory);

                return `
                    <div class="category-card">
                        <img src="${product?.thumbnail || ''}" alt="${currentCategory}">
                        <div class="category-info">
                            <h3 style="text-transform: capitalize;">${currentCategory}</h3>
                            <h4>UP TO ${Math.round(product?.discountPercentage || 0)}% OFF</h4>
                            <p>Shop Now</p>
                        </div>
                    </div>
                `;
            }).join('');
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    }

    // 4. Mega Menu Builder
    async function loadMegaMenu() {
        try {
            const response = await fetch("./api/megamenu.json");
            const result = await response.json();

            if (result.success && Array.isArray(result.data)) {
                renderNavigation(result.data);
            }
        } catch (error) {
            console.error("Error loading mega menu:", error);
        }
    }

    function renderNavigation(categoriesData) {
        const navMenu = document.getElementById("nav-menu");
        if (!navMenu) return;

        navMenu.innerHTML = "";

        categoriesData.forEach(category => {
            const li = document.createElement("li");
            li.className = `nav-item nav-${category.slug.toLowerCase()}`;

            const mainLink = document.createElement("a");
            mainLink.className = "nav-link";
            mainLink.href = `products.php?gender=${category.slug}`;
            mainLink.innerHTML = category.slug === "studio" ? `${category.name} <sup id="sup">NEW</sup>` : category.name;

            const megaMenu = document.createElement("div");
            megaMenu.className = "mega-menu";

            if (Array.isArray(category.sections)) {
                category.sections.forEach(section => {
                    const column = document.createElement("div");
                    column.className = "mega-column";

                    const heading = document.createElement("h4");
                    heading.className = "category-heading";
                    heading.textContent = section.section_name;
                    column.appendChild(heading);

                    if (Array.isArray(section.items)) {
                        const itemList = document.createElement("ul");
                        itemList.className = "mega-item-list";

                        section.items.forEach(item => {
                            const itemLi = document.createElement("li");
                            const itemLink = document.createElement("a");
                            itemLink.textContent = item.name;
                            itemLink.href = `products.php?gender=${category.slug}&category=${item.slug}`;

                            itemLi.appendChild(itemLink);
                            itemList.appendChild(itemLi);
                        });

                        column.appendChild(itemList);
                    }

                    megaMenu.appendChild(column);
                });
            }

            li.appendChild(mainLink);
            li.appendChild(megaMenu);
            navMenu.appendChild(li);
        });
    }

    // 5. Optimized Real-Time Search Handler
    const searchInput = document.getElementById('searchInput');
    const resultsContainer = document.getElementById('resultsContainer');
    let debounceTimer;
    let abortController = null;
    let selectedIndex = -1;

    async function searchProducts(query) {
        if (!resultsContainer) return;

        const cleanQuery = query.trim();
        if (!cleanQuery) {
            resultsContainer.innerHTML = '';
            resultsContainer.style.display = 'none';
            return;
        }

        // Cancel previous pending fetch requests
        if (abortController) {
            abortController.abort();
        }
        abortController = new AbortController();

        try {
            // Correct DummyJSON search endpoint
            const response = await fetch(
                `https://dummyjson.com/products/search?q=${encodeURIComponent(cleanQuery)}`,
                { signal: abortController.signal }
            );
            const data = await response.json();

            renderResults(data.products, cleanQuery);
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.error('Error fetching search results:', error);
                resultsContainer.innerHTML = '<p class="search-message">Failed to load products.</p>';
                resultsContainer.style.display = 'block';
            }
        }
    }

    function renderResults(products, query = '') {
        selectedIndex = -1; // Reset keyboard selection index

        if (!products || products.length === 0) {
            resultsContainer.innerHTML = '<p class="search-message">No matching products found.</p>';
            resultsContainer.style.display = 'block';
            return;
        }

        const cleanQuery = query.toLowerCase();

        // Search across title, category, and brand
        const filteredProducts = products.filter(product => {
            const titleMatch = product.title.toLowerCase().includes(cleanQuery);
            const catMatch = product.category?.toLowerCase().includes(cleanQuery);
            const brandMatch = product.brand?.toLowerCase().includes(cleanQuery);
            return titleMatch || catMatch || brandMatch;
        });

        if (filteredProducts.length === 0) {
            resultsContainer.innerHTML = '<p class="search-message">No matching suggestions.</p>';
            resultsContainer.style.display = 'block';
            return;
        }

        resultsContainer.innerHTML = filteredProducts
            .slice(0, 8) // Limit to top 8 items for a cleaner UI
            .map(product => {
                const highlightedTitle = highlightMatch(product.title, query);
                // const catadata = product.category || '';
                const brand = product.brand ? `<span class="suggestion-brand">${product.brand}</span>` : '';

                return `
                    <a href="products.php?search=${encodeURIComponent(product.title)}" class="suggestion-item">
                        <div class="product-card">
                            <div class="suggestion-info">
                                <h4 class="suggestion-title">${highlightedTitle}</h4>
                                ${brand}
                            </div>
                        </div>
                    </a>
                `;
            }).join('');

        resultsContainer.style.display = 'block';
    }

    // Helper to highlight matching query text inside results
    function highlightMatch(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        return text.replace(regex, '<mark class="highlight">$1</mark>');
    }

    function handleSearchInput(e) {
        const query = e.target.value;

        clearTimeout(debounceTimer);
        // Adjusted debounce from 30ms to 300ms
        debounceTimer = setTimeout(() => {
            searchProducts(query);
        }, 300);
    }

    // Keyboard navigation support (Arrow Keys & Enter)
    function handleKeyDown(e) {
        if (!resultsContainer || resultsContainer.style.display === 'none') return;

        const items = resultsContainer.querySelectorAll('.suggestion-item');
        if (!items.length) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = (selectedIndex + 1) % items.length;
            updateActiveItem(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = (selectedIndex - 1 + items.length) % items.length;
            updateActiveItem(items);
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
            e.preventDefault();
            items[selectedIndex].click();
        } else if (e.key === 'Escape') {
            resultsContainer.style.display = 'none';
        }
    }

    function updateActiveItem(items) {
        items.forEach((item, idx) => {
            item.classList.toggle('active', idx === selectedIndex);
            if (idx === selectedIndex) {
                item.scrollIntoView({ block: 'nearest' });
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', handleSearchInput);
        searchInput.addEventListener('keydown', handleKeyDown);
    }

    // Hide search suggestions on click outside
    document.addEventListener('click', (e) => {
        if (resultsContainer && searchInput) {
            if (!searchInput.contains(e.target) && !resultsContainer.contains(e.target)) {
                resultsContainer.style.display = 'none';
            }
        }
    });

    // Re-show suggestions if user clicks back into an input with value
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            if (resultsContainer && resultsContainer.innerHTML.trim() !== '') {
                resultsContainer.style.display = 'block';
            }
        });
    }

    fetchCategories();
    loadMegaMenu();
});