document.addEventListener("DOMContentLoaded", () => {

    const imageCarousel = document.getElementById("carouselContainer");
    const imagePrevButton = document.querySelector(".prev");
    const imageNextButton = document.querySelector(".next");
    const dotsContainer = document.getElementById("dots");

    let currentIndex = 1;

    const images = [
        { index: 1, url: "./assets/one.jpg", title: "hrx" },
        { index: 2, url: "./assets/two.jpg", title: "hrx1" },
        { index: 3, url: "./assets/three.png", title: "hrx2" },
        { index: 4, url: "./assets/four.jpg", title: "hrx3" }
    ];

    if (imageCarousel && dotsContainer) {
        // Create navigation dots
        images.forEach((image, index) => {
            const dot = document.createElement("span");
            dot.classList.add("dot");
            if (index === 0) dot.classList.add("active");

            dot.addEventListener("click", () => {
                currentIndex = index + 1;
                showImageSlide();
            });

            dotsContainer.appendChild(dot);
        });

        // Add cloned last image (for seamless loop)
        const lastImage = document.createElement("img");
        lastImage.src = images[images.length - 1].url;
        lastImage.alt = images[images.length - 1].title;
        imageCarousel.appendChild(lastImage);

        // Add original images
        images.forEach((image) => {
            const img = document.createElement("img");
            img.src = image.url;
            img.alt = image.title;
            imageCarousel.appendChild(img);
        });

        // Add cloned first image (for seamless loop)
        const firstImage = document.createElement("img");
        firstImage.src = images[0].url;
        firstImage.alt = images[0].title;
        imageCarousel.appendChild(firstImage);

        // Set initial position
        imageCarousel.style.transform = `translateX(-${currentIndex * 100}%)`;

        function updateDots() {
            const dots = document.querySelectorAll(".dot");
            dots.forEach(dot => dot.classList.remove("active"));

            let dotIndex = currentIndex - 1;
            if (dotIndex < 0) dotIndex = images.length - 1;
            if (dotIndex >= images.length) dotIndex = 0;

            if (dots[dotIndex]) {
                dots[dotIndex].classList.add("active");
            }
        }

        function showImageSlide() {
            imageCarousel.style.transition = "transform 0.5s ease-in-out infinite";
            imageCarousel.style.transform = `translateX(-${currentIndex * 100}%)`;
            updateDots();
        }

        if (imageNextButton) {
            imageNextButton.addEventListener("click", () => {
                currentIndex++;
                showImageSlide();
            });
        }

        if (imagePrevButton) {
            imagePrevButton.addEventListener("click", () => {
                currentIndex--;
                showImageSlide();
            });
        }

        // 7. Infinite loop
        imageCarousel.addEventListener(
            "transitionend",
            () => {

                if (
                    currentIndex === images.length + 1
                ) {

                    imageCarousel.style.transition =
                        "none";

                    currentIndex = 1;

                    imageCarousel.style.transform =
                        `translateX(-${currentIndex * 100}%)`;

                }


                // When going before first image
                if (
                    currentIndex === 0
                ) {

                    imageCarousel.style.transition =
                        "none";

                    currentIndex =
                        images.length;

                    imageCarousel.style.transform =
                        `translateX(-${currentIndex * 100}%)`;

                }

            }
        );

        // Auto slide every 3 seconds
        setInterval(() => {
            currentIndex++;
            showImageSlide();
        }, 3000);
    }


    /* =========================================================
       2. FETCH CATEGORY CARDS FROM FAKESTORE API
       ========================================================= */
    const categoryContainer = document.getElementById("categoryContainer");

    async function fetchCategories() {
        if (!categoryContainer) return;

        try {
            const response = await fetch("https://fakestoreapi.com/products");
            const products = await response.json();

            // Extract unique categories
            const categories = [...new Set(products.map(product => product.category))];

            categories.forEach(category => {
                const product = products.find(item => item.category === category);
                const card = document.createElement("div");
                card.classList.add("category-card");

                card.innerHTML = `
                    <img src="${product.image}" alt="${category}">
                    <div class="category-info">
                        <h3>${category}</h3>
                        <h4>30-70% OFF</h4>
                        <p>Shop Now</p>
                    </div>
                `;

                categoryContainer.appendChild(card);
            });
        } catch (error) {
            console.error("Error fetching FakeStore products:", error);
        }
    }

    // Call once
    fetchCategories();
    fetchCategories();
    fetchCategories();
    fetchCategories();
    fetchCategories();



    /* =========================================================
       3. FETCH AND RENDER MEGAMENU FROM megamenu.json
       ========================================================= */
    async function loadMegaMenu() {
        try {
            const response = await fetch("./api/megamenu.json");
            if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);



            const result = await response.json();

            console.log(result);
            console.log(result.data)
            if (result.success && Array.isArray(result.data)) {
                renderNavigation(result.data);
            } else {
                console.error("Invalid megamenu JSON structure:", result);
            }
        } catch (error) {
            console.error("Error loading megamenu.json:", error);
        }
    }

    function renderNavigation(categoriesData) {
        const navMenu = document.getElementById("nav-menu");
        if (!navMenu) {
            console.error("Target container #nav-menu not found in DOM.");
            return;
        }

        navMenu.innerHTML = ""; // Clear fallback items

        categoriesData.forEach(category => {
            const li = document.createElement("li");
            li.className = `nav-item nav-${category.slug.toLowerCase()}`;

            // Top-level Navigation Link
            const mainLink = document.createElement("a");
            mainLink.className = "nav-link";
            mainLink.href = `products.php?gender=${category.slug}`;

            if (category.slug.toLowerCase() === "studio") {
                mainLink.innerHTML = `${category.name} <sup id="sup">NEW</sup>`;
            } else {
                mainLink.textContent = category.name;
            }

            // Mega Menu Dropdown Container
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

    // Trigger Mega Menu Fetch
    loadMegaMenu();

});
