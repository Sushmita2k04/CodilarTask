

const imageCarousel = document.getElementById("carouselContainer");

const imagePrevButton =
    document.querySelector(".prev");

const imageNextButton =
    document.querySelector(".next");

const dotsContainer =
    document.getElementById("dots");


let currentIndex = 1;

let images = [
    {
        index: 1,
        url: "./assets/one.jpg",
        title: "hrx"
    },
    {
        index: 2,
        url: "./assets/two.jpg",
        title: "hrx1"
    },
    {
        index: 3,
        url: "./assets/three.png",
        title: "hrx2"
    },
    {
        index: 4,
        url: "./assets/four.jpg",
        title: "hrx3"
    }
];


// Create dots
images.forEach((image, index) => {

    const dot = document.createElement("span");

    dot.classList.add("dot");

    if (index === 0) {
        dot.classList.add("active");
    }

    dot.addEventListener("click", () => {

        currentIndex = index + 1;

        showImageSlide();

    });

    dotsContainer.appendChild(dot);

});


// Create cloned last image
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


// Create cloned first image
const firstImage = document.createElement("img");

firstImage.src = images[0].url;

firstImage.alt = images[0].title;

imageCarousel.appendChild(firstImage);


// Initial position
imageCarousel.style.transform =
    `translateX(-${currentIndex * 100}%)`;


// Update dots
function updateDots() {

    const dots =
        document.querySelectorAll(".dot");

    dots.forEach(dot => {

        dot.classList.remove("active");

    });

    let dotIndex =
        currentIndex - 1;

    if (dotIndex < 0) {

        dotIndex =
            images.length - 1;

    }

    if (dotIndex >= images.length) {

        dotIndex = 0;

    }

    dots[dotIndex]
        .classList.add("active");

}


// Show image slide
function showImageSlide() {

    imageCarousel.style.transition =
        "transform 0.5s ease-in-out";

    imageCarousel.style.transform =
        `translateX(-${currentIndex * 100}%)`;

    updateDots();

}


// Next image
imageNextButton.addEventListener("click", () => {

    currentIndex++;

    showImageSlide();

});


// Previous image
imagePrevButton.addEventListener("click", () => {

    currentIndex--;

    showImageSlide();

});


// Infinite loop
imageCarousel.addEventListener(
    "transitionend",
    () => {

        // Reached cloned first image
        if (
            currentIndex ===
            images.length + 1
        ) {

            imageCarousel.style.transition =
                "none";

            currentIndex = 1;

            imageCarousel.style.transform =
                `translateX(-${currentIndex * 100}%)`;

            updateDots();

        }


        // Reached cloned last image
        if (
            currentIndex === 0
        ) {

            imageCarousel.style.transition =
                "none";

            currentIndex =
                images.length;

            imageCarousel.style.transform =
                `translateX(-${currentIndex * 100}%)`;

            updateDots();

        }

    }
);


// Auto slide image carousel
setInterval(() => {

    currentIndex++;

    showImageSlide();

}, 3000);



const categoryContainer =
    document.getElementById("categoryContainer");

async function fetchCategories() {

    try {

        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        const products =
            await response.json();


        // Get unique categories
        const categories = [
            ...new Set(
                products.map(product => product.category)
            )
        ];


        categories.forEach(category => {


            // Find first product of category
            const product =
                products.find(
                    item =>
                        item.category === category
                );


            const card =
                document.createElement("div");


            card.classList.add(
                "category-card"
            );


            card.innerHTML = `

                <img
                    src="${product.image}"
                    alt="${category}"
                >

                <div class="category-info">

                    <h3>
                        ${category}
                    </h3>

                    <h4>
                        30-70% OFF
                    </h4>

                    <p>
                        Shop Now
                    </p>

                </div>

            `;


            categoryContainer.appendChild(
                card
            );

        });

    }

    catch (error) {

        console.log(
            "Error fetching products:",
            error
        );

    }

}
fetchCategories();
fetchCategories();
fetchCategories();
fetchCategories();
fetchCategories();

const navItems =
    document.querySelectorAll(".nav-item");

navItems.forEach(item => {

    item.addEventListener("click", function (event) {

        if (window.innerWidth <= 768) {

            event.stopPropagation();

            this.classList.toggle("active");

        }

    });

});

document.addEventListener('DOMContentLoaded', () => {
    const flashMessage = document.getElementById('flash-message');

    if (flashMessage) {
        // Wait 2 seconds (2000 ms) before starting the fade-out
        setTimeout(() => {
            flashMessage.classList.add('hide');

            // Remove the element completely after the CSS transition finishes (0.5s)
            setTimeout(() => {
                flashMessage.remove();
            }, 500);
        }, 2000);
    }
});