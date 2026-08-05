<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Products - Store</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style/index.css">
    <link rel="stylesheet" href="style/navbar.css">
    <link rel="stylesheet" href="style/products.css">
    <link rel="stylesheet" href="style/footer.css">
    <!-- Swiper CSS -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />

    <!-- Swiper JS -->
    <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
</head>

<body>

    <!-- Include Navigation Bar -->
    <?php include 'navbar.php'; ?>

    <main class="plp-container">
        <?php
        $search = isset($_GET['search']) ? htmlspecialchars($_GET['search']) : '';
        $category = isset($_GET['category']) ? htmlspecialchars($_GET['category']) : 'Products';

        $displayTitle = $search ? "Search results for \"" . $search . "\"" : ucfirst($category);
        ?>
        <!-- BREADCRUMB -->
        <nav class="breadcrumb">
            <a href="index.php">Home</a> / <span id="breadcrumb-category">
                <?php echo $displayTitle; ?>
            </span>
        </nav>

        <!-- HEADER -->
        <header class="page-header">
            <span class="product-count" id="product-count">- 0 items</span>
        </header>

        <div class="plp-layout">
            <!-- SIDEBAR FILTERS -->
            <aside class="sidebar-filters">
                <div class="filter-header">
                    <h3>FILTERS</h3>

                </div>

                <!-- CATEGORIES (Injected by JS) -->
                <div class="filter-group filter-group-categories"></div>

                <div class="filter-group filter-group-brands"></div>

                <!-- PRICE -->
                <div class="filter-group">
                    <div class="filter-title">PRICE RANGE</div>

                    <div class="range-slider-container">
                        <input type="range" id="price-min-range" min="0" max="2000" value="0" step="10">
                        <input type="range" id="price-max-range" min="0" max="2000" value="2000" step="10">
                    </div>

                    <div class="price-labels">
                        <span id="price-min-value">₹0</span> - <span id="price-max-value">₹2000</span>
                    </div>
                </div>
            </aside>

            <!-- PRODUCT GRID SECTION -->
            <section class="product-content">
                <div class="top-filter-bar">
                    <div class="sort-container">
                        <label for="sort-select">Sort by :</label>
                        <select id="sort-select" class="sort-select">
                            <option value="recommended">Recommended</option>
                            <option value="low">Price: Low to High</option>
                            <option value="high">Price: High to Low</option>
                            <option value="rating">Customer Rating</option>
                        </select>
                    </div>
                </div>

                <div class="product-grid" id="product-grid">
                    <!-- Cards rendered via JS -->
                </div>
            </section>
        </div>
    </main>

    <?php include 'footer.php'; ?>

    <!-- JS SCRIPTS LOADED BEFORE CLOSING BODY TAG -->
    <script src="script.js"></script>
    <script src="products.js"></script>

</body>

</html>