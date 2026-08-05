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
    <!-- Swiper CSS -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />

    <!-- Swiper JS -->
    <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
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

        <div class="swiper mySwiper">
            <div class="swiper-wrapper">
                <div class="swiper-slide"><img src="./assets/one.jpg" alt="hrx"></div>
                <div class="swiper-slide"><img src="./assets/two.jpg" alt="hrx1"></div>
                <div class="swiper-slide"><img src="./assets/three.png" alt="hrx2"></div>
                <div class="swiper-slide"><img src="./assets/four.jpg" alt="hrx3"></div>
            </div>

            <!-- Pagination & Navigation Controls -->
            <div class="swiper-pagination"></div>
            <!-- <div class="swiper-button-prev"></div>
            <div class="swiper-button-next"></div> -->
        </div>
        </section>

        <section class="shop-category">
            <h2>SHOP BY CATEGORY</h2>

            <div class="category-grid" id="categoryContainer"> </div>
        </section>



        <?php
        include "footer.php";
        ?>

        <!-- Bottom Navigation Bar -->
        <nav class="bottom-nav">
            <a href="#" class="nav-item active">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Myntra_Logo.png" alt="Home"
                    class="nav-icon-img">
                <span>Home</span>
            </a>
            <a href="#" class="nav-item">
                <span class="fwd-logo">FWD</span>
                <span>Under ₹999</span>
            </a>
            <a href="#" class="nav-item">
                <div class="mnow-logo">m<span>now</span></div>
                <span>30min delivery</span>
            </a>
            <a href="#" class="nav-item">
                <i class="fa-regular fa-user nav-icon"></i>
                <span>Profile</span>
            </a>
        </nav>
    </main>


    <script src="script.js"></script>
</body>

</html>