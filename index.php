<?php
session_start();

require_once "classes/Auth.php";

$auth = new Auth();

// Reads $_SESSION['user_id']
$isLoggedIn = $auth->isLoggedIn();

// Reads $_SESSION['user_email']
$userEmail = $auth->getUserEmail();

// Catch 2-second flash notification
$statusMessage = $_SESSION['status_message'] ?? null;
unset($_SESSION['status_message']);

?>


<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Online Shopping for Women, Men & Kids</title>
    <link rel="stylesheet" href="style/index.css">
    <link rel="stylesheet" href="style/navbar.css">
    <link rel="stylesheet" href="style/footer.css">
    <link rel="stylesheet" href="style/products.css">
    <link rel="shortcut icon" href="./assets/logo.png" type="image/x-icon">
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" />
</head>

<body>
    <?php
    // Retrieve and immediately clear the status message so it doesn't persist on refresh
    $statusMessage = $_SESSION['status_message'] ?? null;
    unset($_SESSION['status_message']);
    ?>
    <?php if ($statusMessage): ?>
        <div id="flash-message" class="flash-message">
            <?php echo htmlspecialchars($statusMessage); ?>
        </div>
    <?php endif; ?>
    <main>
        <?php include 'navbar.php'; ?>
        <section class="discount"><img src="./assets/discount.jpg" alt="discount"></section>

        <section class="carosel-parent">
            <div class="carousel">
                <button class="prev">&#10094;</button>
                <div class="carousel-container" id="carouselContainer">
                    <!-- Images dynamically added -->
                </div>
                <button class="next">&#10095;</button>
            </div>
        </section>

        <!-- Dots -->
        <div class="dots" id="dots"></div>

        <section class="offer-section">
            <div class="offer-slide active">
                <img src="./assets/offer.gif" alt="BOBCARD">
            </div>



            <!-- <button class="offer-next" id="offerNext">❯</button> -->
        </section>

        <section class="shop-category">
            <h2>SHOP BY CATEGORY</h2>

            <div class="category-grid" id="categoryContainer">
                <div class="category-card">
                    <img src="./assets/one.jpg" alt="Ethnic Wear">
                    <div class="category-info">
                        <h3>Ethnic Wear</h3>
                        <h4>50-80% OFF</h4>
                        <p>Shop Now</p>
                    </div>
                </div>

                <div class="category-card">
                    <img src="./assets/two.jpg" alt="Casual Wear">
                    <div class="category-info">
                        <h3>Casual Wear</h3>
                        <h4>40-80% OFF</h4>
                        <p>Shop Now</p>
                    </div>
                </div>

                <div class="category-card">
                    <img src="./assets/three.png" alt="Men's Activewear">
                    <div class="category-info">
                        <h3>Men's Activewear</h3>
                        <h4>30-70% OFF</h4>
                        <p>Shop Now</p>
                    </div>
                </div>

                <div class="category-card">
                    <img src="./assets/four.jpg" alt="Women's Activewear">
                    <div class="category-info">
                        <h3>Women's Activewear</h3>
                        <h4>30-70% OFF</h4>
                        <p>Shop Now</p>
                    </div>
                </div>
            </div>
        </section>
    </main>
    <?php
    include "footer.php";
    ?>

    <script src="script.js"></script>
</body>

</html>