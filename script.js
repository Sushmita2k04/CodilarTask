document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // 1. Mobile Hamburger Menu Toggle
    // -------------------------------------------------------------
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navigation = document.querySelector('.navigation');

    if (hamburgerBtn && navigation) {
        hamburgerBtn.addEventListener('click', () => {
            navigation.classList.toggle('active');
        });
    }

    // -------------------------------------------------------------
    // 2. Swiper Carousel Initialization
    // -------------------------------------------------------------
    if (typeof Swiper !== 'undefined' && document.querySelector('.mySwiper')) {
        const swiper = new Swiper('.mySwiper', {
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

    // -------------------------------------------------------------
    // 3. Category Grid Loader
    // -------------------------------------------------------------
    const categoryContainer = document.getElementById("categoryContainer");

    async function fetchCategories() {
        if (!categoryContainer) return;

        try {
            const response = await fetch("https://dummyjson.com/products?limit=0");
            const data = await response.json();
            const products = data.products;

            const categories = [...new Set(products.map(item => item.category))];
            // categories.forEach(cat => {
            //     console.log(cat);

            // })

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

    // -------------------------------------------------------------
    // 4. Mega Menu Builder
    // -------------------------------------------------------------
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
        if (!navMenu) {
            console.error("Target container #nav-menu not found in DOM.");
            return;
        }

        navMenu.innerHTML = ""; // Clear fallback elements

        categoriesData.forEach(category => {
            const li = document.createElement("li");
            li.className = `nav-item nav-${category.slug.toLowerCase()}`;

            const mainLink = document.createElement("a");
            mainLink.className = "nav-link";
            mainLink.href = `products.php?gender=${category.slug}`;

            if (category.slug === "studio") {
                mainLink.innerHTML = `${category.name} <sup id="sup">NEW</sup>`;
            } else {
                mainLink.textContent = category.name;
            }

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

    // -------------------------------------------------------------
    // 5. Real-Time Search Handler 
    // -------------------------------------------------------------
    const searchInput = document.getElementById('searchInput');
    const resultsContainer = document.getElementById('resultsContainer');
    let debounceTimer;

    async function searchProducts(query) {
        if (!resultsContainer) return;

        if (!query.trim()) {
            resultsContainer.innerHTML = '';
            return;
        }

        try {
            const response = await fetch(`https://dummyjson.com/products?q=${encodeURIComponent(query)}`);
            const data = await response.json();

            renderResults(data.products);
        } catch (error) {
            console.error('Error fetching search results:', error);
            resultsContainer.innerHTML = '<p>Failed to load products.</p>';
        }
    }

    function renderResults(products) {
        if (!products || products.length === 0) {
            resultsContainer.innerHTML = '<p>No products found.</p>';
            return;
        }

        resultsContainer.innerHTML = products
            .map(
                (product) => `
        <a href="products.php?search=${encodeURIComponent(product.title)}" class="suggestion-item">
            <div class="product-card">
                
                <div class="suggestion-info">
                    <h4 class="suggestion-title">${product.title}</h4>
                </div>
            </div>
        </a>
    `
            )
            .join('');
    }

    function handleSearchInput(e) {
        const query = e.target.value;

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            searchProducts(query);
        }, 300);
    }

    if (searchInput) {
        searchInput.addEventListener('input', handleSearchInput);
    }

    // -------------------------------------------------------------
    // Execute Data Loading Functions
    // -------------------------------------------------------------
    fetchCategories();
    loadMegaMenu();
});