document.addEventListener("DOMContentLoaded", () => {
    // Waits until the HTML page is completely loaded

    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navigation = document.querySelector('.navigation');

    if (hamburgerBtn && navigation) {
        hamburgerBtn.addEventListener('click', () => {
            navigation.classList.toggle('active');
        });
    }

    // Swiper Carousel Initialization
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

    const categoryContainer = document.getElementById("categoryContainer");

    async function fetchCategories() {
        if (!categoryContainer) return;

        try {
            // 1. Fetch products from DummyJSON API
            const response = await fetch("https://dummyjson.com/products?limit=0");
            const data = await response.json();
            const products = data.products; // Access array inside response

            // 2. Extract unique categories using Set
            const categories = [...new Set(products.map(item => item.category))];

            // 3. Render unique category cards
            categoryContainer.innerHTML = categories.map(currentCategory => {
                // Find first product in this category to grab thumbnail image
                const product = products.find(item => item.category === currentCategory);

                return `
                    <div class="category-card">
                        <img src="${product?.thumbnail || ''}" alt="${currentCategory}">
                        <div class="category-info">
                            <h3 style="text-transform: capitalize;">${currentCategory}</h3>
                            <h4>UP TO ${product?.discountPercentage || 0}% OFF</h4>
                            <p>Shop Now</p>
                        </div>
                    </div>
                `;
            }).join('');
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    }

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

            // Top-level Nav Link
            const mainLink = document.createElement("a");
            mainLink.className = "nav-link";
            mainLink.href = `products.php?gender=${category.slug}`;

            // Preserve special tags like <sup id="sup">NEW</sup> for STUDIO
            if (category.slug === "studio") {
                mainLink.innerHTML = `${category.name} <sup id="sup">NEW</sup>`;
            } else {
                mainLink.textContent = category.name;
            }

            // Mega Menu Wrapper
            const megaMenu = document.createElement("div");
            megaMenu.className = "mega-menu";

            // Render Sub-Sections (Topwear, Bottomwear, etc.)
            if (Array.isArray(category.sections)) {
                category.sections.forEach(section => {
                    const column = document.createElement("div");
                    column.className = "mega-column";

                    // Section Title / Heading
                    const heading = document.createElement("h4");
                    heading.className = "category-heading";
                    heading.textContent = section.section_name;
                    column.appendChild(heading);

                    // Section Items wrapped in a list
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

    // Execute functions
    fetchCategories();
    loadMegaMenu(); // Added execution here
});