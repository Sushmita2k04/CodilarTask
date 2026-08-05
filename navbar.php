<?php
// 1. Ensure session is active before reading session variables
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// 2. Safely initialize user variables
$isLoggedIn = isset($_SESSION['user_id']);
$userEmail = $_SESSION['user_email'] ?? '';
?>
<nav class="navbar">

    <section class="logo">
        <div class="hamburger-btn" id="hamburger-btn">
            <i class="fa-solid fa-bars"></i>
        </div>
        <picture>
            <a href="index.php">
                <figure><img src="./assets/logo.png" alt="logo"></figure>
            </a>
        </picture>
    </section>

    <section class="navigation">

        <ul class="nav-menu" id="nav-menu">
            <!-- Content will be populated dynamically via JavaScript -->
        </ul>

    </section>
    <div class="search-wrapper">
        <form action="products.php" method="GET" class="search">
            <article>
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="search" name="search" id="searchInput" placeholder="Search for products, brands and more"
                    value="<?php echo isset($_GET['search']) ? htmlspecialchars($_GET['search']) : ''; ?>"
                    autocomplete="off">
            </article>
        </form>

        <!-- ADD THIS: Dropdown suggestions container -->
        <div class="search-suggestion" id="resultsContainer"></div>
    </div>

    <!-- Container where search results will render -->
    <div id="resultsContainer"></div>

    <section class="profile">
        <aside>
            <ul>
                <!-- DYNAMIC PROFILE ITEM WITH HOVER DROPDOWN -->
                <li class="profile-container">
                    <?php if ($isLoggedIn): ?>
                        <a href="profile.php">
                            <i class="fa-regular fa-user"></i>
                        </a>
                        <p class="profile-para">Account</p>
                    <?php else: ?>
                        <a href="login.php">
                            <i class="fa-regular fa-user"></i>
                        </a>
                        <p class="profile-para">Profile</p>
                    <?php endif; ?>

                    <!-- HOVER DROPDOWN CONTAINER -->
                    <div class="profile-dropdown" id="profile-dropdown">
                        <div class="dropdown-header">
                            <?php if ($isLoggedIn): ?>
                                <h4>Hello
                                    <?php echo htmlspecialchars(explode('@', $userEmail)[0]); ?>
                                </h4>
                                <p>
                                    <?php echo htmlspecialchars($userEmail); ?>
                                </p>
                            <?php else: ?>
                                <h4>Welcome</h4>
                                <p>To access account and manage orders</p>
                                <a href="login.php" class="login-btn">LOGIN / SIGNUP</a>
                            <?php endif; ?>
                        </div>

                        <hr>

                        <ul class="dropdown-links">
                            <li><a href="orders.php">Orders</a></li>
                            <li><a href="<?php echo $isLoggedIn ? 'wishlist.php' : 'login.php'; ?>">Wishlist</a></li>
                            <li><a href="gift-cards.php">Gift Cards</a></li>
                            <li><a href="contact.php">Contact Us</a></li>
                            <li><a href="insider.php">Myntra Insider <span class="badge-new">New</span></a></li>
                        </ul>

                        <?php if ($isLoggedIn): ?>
                            <hr>
                            <ul class="dropdown-links">
                                <li><a href="credit.php">Myntra Credit</a></li>
                                <li><a href="coupons.php">Coupons</a></li>
                                <li><a href="saved-cards.php">Saved Cards</a></li>
                                <li><a href="saved-vpa.php">Saved VPA</a></li>
                                <li><a href="addresses.php">Saved Addresses</a></li>
                            </ul>
                            <hr>
                            <div class="dropdown-logout">
                                <a href="logout.php">Logout</a>
                            </div>
                        <?php endif; ?>
                    </div>
                </li>

                <li>
                    <a href="<?php echo $isLoggedIn ? 'wishlist.php' : 'login.php'; ?>">
                        <i class="fa-regular fa-heart"></i>
                    </a>
                    <p class="profile-para">Wishlist</p>
                </li>

                <li>
                    <a href="<?php echo $isLoggedIn ? 'bag.php' : 'login.php'; ?>"><i
                            class="fa-solid fa-bag-shopping"></i></a>
                    <p class="profile-para">Bag</p>
                </li>
            </ul>
        </aside>
    </section>


</nav>
<!-- MIDDLE ROW: Location / Delivery Banner -->
<div class="location-bar">
    <div class="location-info">
        <i class="fa-solid fa-location-dot"></i>
        <span class="location-text">
            <strong>Sushmita Kumari Mahato</strong> - 8, balaji street West Bengal
        </span>
    </div>
    <i class="fa-solid fa-chevron-down"></i>
</div>
<!-- BOTTOM ROW: Full Width Rounded Search Bar -->
<div class="search-wrapper1">
    <form action="products.php" method="GET" class="search1">
        <article>
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="search" name="search" id="searchInput" placeholder="Search for brands and products"
                value="<?php echo isset($_GET['search']) ? htmlspecialchars($_GET['search']) : ''; ?>"
                autocomplete="off">
        </article>
    </form>
    <div class="search-suggestion" id="resultsContainer"></div>
</div>