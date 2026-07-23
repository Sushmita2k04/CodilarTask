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
    <link rel="stylesheet" href="index.css">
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
        <nav class="navbar">
            <section class="logo">
                <picture>
                    <a href="index.php">
                        <figure><img src="./assets/logo.png" alt="logo"></figure>
                    </a>
                </picture>
            </section>

            <section class="navigation">
                <ul class="nav-menu">
                    <!-- 1. MEN -->
                    <li class="nav-item nav-men">
                        <a href="#">MEN</a>
                        <div class="mega-menu">
                            <div class="mega-column">
                                <h4 class="category-heading">Topwear</h4>
                                <ul>
                                    <li><a href="#">T-Shirts</a></li>
                                    <li><a href="#">Casual Shirts</a></li>
                                    <li><a href="#">Formal Shirts</a></li>
                                    <li><a href="#">Sweatshirts</a></li>
                                    <li><a href="#">Jackets & Coats</a></li>
                                    <li><a href="#">Suits & Blazers</a></li>
                                </ul>
                                <h4 class="category-heading">Indian & Festive Wear</h4>
                                <ul>
                                    <li><a href="#">Kurtas & Kurta Sets</a></li>
                                    <li><a href="#">Sherwanis</a></li>
                                </ul>
                            </div>
                            <div class="mega-column odd-col">
                                <h4 class="category-heading">Bottomwear</h4>
                                <ul>
                                    <li><a href="#">Jeans</a></li>
                                    <li><a href="#">Casual Trousers</a></li>
                                    <li><a href="#">Formal Trousers</a></li>
                                    <li><a href="#">Shorts</a></li>
                                    <li><a href="#">Track Pants & Joggers</a></li>
                                </ul>
                                <h4 class="category-heading">Innerwear & Sleepwear</h4>
                                <ul>
                                    <li><a href="#">Briefs & Trunks</a></li>
                                    <li><a href="#">Boxers</a></li>
                                </ul>
                            </div>
                            <div class="mega-column">
                                <h4 class="category-heading">Footwear</h4>
                                <ul>
                                    <li><a href="#">Casual Shoes</a></li>
                                    <li><a href="#">Sports Shoes</a></li>
                                    <li><a href="#">Formal Shoes</a></li>
                                    <li><a href="#">Sneakers</a></li>
                                </ul>
                            </div>
                            <div class="mega-column odd-col">
                                <h4 class="category-heading">Personal Care & Grooming</h4>
                                <ul>
                                    <li><a href="#">Trimmers</a></li>
                                    <li><a href="#">Deodorants</a></li>
                                </ul>
                            </div>
                        </div>
                    </li>

                    <!-- 2. WOMEN -->
                    <li class="nav-item nav-women">
                        <a href="#">WOMEN</a>
                        <div class="mega-menu">
                            <div class="mega-column">
                                <h4 class="category-heading">Indian & Fusion Wear</h4>
                                <ul>
                                    <li><a href="#">Kurtas & Suits</a></li>
                                    <li><a href="#">Kurtis, Tunics & Tops</a></li>
                                    <li><a href="#">Sarees</a></li>
                                    <li><a href="#">Ethnic Wear</a></li>
                                    <li><a href="#">Leggings, Salwars & Churidars</a></li>
                                    <li><a href="#">Skirts & Palazzos</a></li>
                                    <li><a href="#">Dress Materials</a></li>
                                    <li><a href="#">Lehenga Cholis</a></li>
                                    <li><a href="#">Dupattas & Shawls</a></li>
                                    <li><a href="#">Jackets</a></li>
                                </ul>
                                <h4 class="category-heading">Belts, Scarves & More</h4>
                                <h4 class="category-heading">Watches & Wearables</h4>
                            </div>

                            <div class="mega-column odd-col">
                                <h4 class="category-heading">Western Wear</h4>
                                <ul>
                                    <li><a href="#">Dresses</a></li>
                                    <li><a href="#">Tops</a></li>
                                    <li><a href="#">Tshirts</a></li>
                                    <li><a href="#">Jeans</a></li>
                                    <li><a href="#">Trousers & Capris</a></li>
                                    <li><a href="#">Shorts & Skirts</a></li>
                                    <li><a href="#">Co-ords</a></li>
                                    <li><a href="#">Playsuits</a></li>
                                    <li><a href="#">Jumpsuits</a></li>
                                    <li><a href="#">Shrugs</a></li>
                                    <li><a href="#">Sweaters & Sweatshirts</a></li>
                                    <li><a href="#">Jackets & Coats</a></li>
                                    <li><a href="#">Blazers & Waistcoats</a></li>
                                </ul>
                                <h4 class="category-heading">Plus Size</h4>
                            </div>

                            <div class="mega-column">
                                <h4 class="category-heading">Maternity</h4>
                                <h4 class="category-heading">Sunglasses & Frames</h4>
                                <h4 class="category-heading">Footwear</h4>
                                <ul>
                                    <li><a href="#">Flats</a></li>
                                    <li><a href="#">Casual Shoes</a></li>
                                    <li><a href="#">Heels</a></li>
                                    <li><a href="#">Boots</a></li>
                                    <li><a href="#">Sports Shoes & Floaters</a></li>
                                </ul>
                                <h4 class="category-heading">Sports & Active Wear</h4>
                                <ul>
                                    <li><a href="#">Clothing</a></li>
                                    <li><a href="#">Footwear</a></li>
                                    <li><a href="#">Sports Accessories</a></li>
                                    <li><a href="#">Sports Equipment</a></li>
                                </ul>
                            </div>

                            <div class="mega-column odd-col">
                                <h4 class="category-heading">Lingerie & Sleepwear</h4>
                                <ul>
                                    <li><a href="#">Bra</a></li>
                                    <li><a href="#">Briefs</a></li>
                                    <li><a href="#">Shapewear</a></li>
                                    <li><a href="#">Sleepwear & Loungewear</a></li>
                                    <li><a href="#">Swimwear</a></li>
                                    <li><a href="#">Camisoles & Thermals</a></li>
                                </ul>
                                <h4 class="category-heading">Beauty & Personal Care</h4>
                                <ul>
                                    <li><a href="#">Makeup</a></li>
                                    <li><a href="#">Skincare</a></li>
                                    <li><a href="#">Premium Beauty</a></li>
                                    <li><a href="#">Lipsticks</a></li>
                                    <li><a href="#">Fragrances</a></li>
                                </ul>
                            </div>

                            <div class="mega-column">
                                <h4 class="category-heading">Gadgets</h4>
                                <ul>
                                    <li><a href="#">Smart Wearables</a></li>
                                    <li><a href="#">Fitness Gadgets</a></li>
                                    <li><a href="#">Headphones</a></li>
                                    <li><a href="#">Speakers</a></li>
                                </ul>
                                <h4 class="category-heading">Jewellery</h4>
                                <ul>
                                    <li><a href="#">Fashion Jewellery</a></li>
                                    <li><a href="#">Fine Jewellery</a></li>
                                    <li><a href="#">Earrings</a></li>
                                </ul>
                                <h4 class="category-heading">Backpacks</h4>
                                <h4 class="category-heading">Handbags, Bags & Wallets</h4>
                                <h4 class="category-heading">Luggages & Trolleys</h4>
                            </div>
                        </div>
                    </li>

                    <!-- 3. KIDS -->
                    <li class="nav-item nav-kids">
                        <a href="#">KIDS</a>
                        <div class="mega-menu">
                            <div class="mega-column">
                                <h4 class="category-heading">Boys Clothing</h4>
                                <ul>
                                    <li><a href="#">T-Shirts</a></li>
                                    <li><a href="#">Shirts</a></li>
                                    <li><a href="#">Shorts</a></li>
                                    <li><a href="#">Jeans & Trousers</a></li>
                                </ul>
                            </div>
                            <div class="mega-column odd-col">
                                <h4 class="category-heading">Girls Clothing</h4>
                                <ul>
                                    <li><a href="#">Dresses</a></li>
                                    <li><a href="#">Tops & Tshirts</a></li>
                                    <li><a href="#">Clothing Sets</a></li>
                                </ul>
                            </div>
                            <div class="mega-column">
                                <h4 class="category-heading">Footwear</h4>
                                <ul>
                                    <li><a href="#">Casual Shoes</a></li>
                                    <li><a href="#">Sports Shoes</a></li>
                                </ul>
                            </div>
                        </div>
                    </li>

                    <!-- 4. HOME -->
                    <li class="nav-item nav-home">
                        <a href="#">HOME</a>
                        <div class="mega-menu">
                            <div class="mega-column">
                                <h4 class="category-heading">Bed Linen & Furnishing</h4>
                                <ul>
                                    <li><a href="#">Bedsheets</a></li>
                                    <li><a href="#">Bed Covers</a></li>
                                    <li><a href="#">Blankets & Quilts</a></li>
                                </ul>
                            </div>
                            <div class="mega-column odd-col">
                                <h4 class="category-heading">Flooring & Decor</h4>
                                <ul>
                                    <li><a href="#">Carpets & Rugs</a></li>
                                    <li><a href="#">Door Mats</a></li>
                                    <li><a href="#">Clocks</a></li>
                                </ul>
                            </div>
                        </div>
                    </li>

                    <!-- 5. BEAUTY -->
                    <li class="nav-item nav-beauty">
                        <a href="#">BEAUTY</a>
                        <div class="mega-menu">
                            <div class="mega-column">
                                <h4 class="category-heading">Makeup</h4>
                                <ul>
                                    <li><a href="#">Lipstick</a></li>
                                    <li><a href="#">Mascara</a></li>
                                    <li><a href="#">Foundation</a></li>
                                </ul>
                            </div>
                            <div class="mega-column odd-col">
                                <h4 class="category-heading">Skincare</h4>
                                <ul>
                                    <li><a href="#">Face Moisturizer</a></li>
                                    <li><a href="#">Cleanser</a></li>
                                    <li><a href="#">Sunscreens</a></li>
                                </ul>
                            </div>
                        </div>
                    </li>

                    <!-- 6. GENZ -->
                    <li class="nav-item nav-genz">
                        <a href="#">GENZ</a>
                        <div class="mega-menu">
                            <div class="mega-column">
                                <h4 class="category-heading">Aesthetics</h4>
                                <ul>
                                    <li><a href="#">Y2K Fashion</a></li>
                                    <li><a href="#">Baggy Jeans</a></li>
                                    <li><a href="#">Corset Tops</a></li>
                                </ul>
                            </div>
                        </div>
                    </li>

                    <!-- 7. STUDIO -->
                    <li class="nav-item nav-studio">
                        <a href="#">STUDIO <sup id="supp">NEW</sup></a>
                        <div class="mega-menu">
                            <div class="mega-column">
                                <h4 class="category-heading">Studio Essentials</h4>
                                <ul>
                                    <li><a href="#">Influencer Looks</a></li>
                                    <li><a href="#">Style Guides</a></li>
                                </ul>
                            </div>
                        </div>
                    </li>
                </ul>
            </section>

            <section class="search">
                <article>
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="search" placeholder="Search for products, brands and more">
                </article>
            </section>

            <section class="profile">
                <aside>
                    <ul>
                        <!-- DYNAMIC PROFILE ITEM WITH HOVER DROPDOWN -->
                        <li class="profile-container">
                            <?php if ($isLoggedIn): ?>
                                <a href="profile.php">
                                    <i class="fa-regular fa-user"></i>
                                </a>
                                <p>Account</p>
                            <?php else: ?>
                                <a href="login.php">
                                    <i class="fa-regular fa-user"></i>
                                </a>
                                <p>Profile</p>
                            <?php endif; ?>

                            <!-- HOVER DROPDOWN CONTAINER -->
                            <div class="profile-dropdown">
                                <div class="dropdown-header">
                                    <?php if (isset($_SESSION['user_id'])): ?>
                                        <h4>Hello <?php echo htmlspecialchars(explode('@', $userEmail)[0]); ?></h4>
                                        <p><?php echo htmlspecialchars($userEmail); ?></p>
                                    <?php else: ?>
                                        <h4>Welcome</h4>
                                        <p>To access account and manage orders</p>
                                        <a href="login.php" class="login-btn">LOGIN / SIGNUP</a>
                                    <?php endif; ?>
                                </div>

                                <hr>

                                <ul class="dropdown-links">
                                    <li><a href="orders.php">Orders</a></li>
                                    <li><a href="<?php echo $isLoggedIn ? 'wishlist.php' : 'login.php'; ?>">Wishlist</a>
                                    </li>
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
                            <p>Wishlist</p>
                        </li>

                        <li>
                            <a href="bag.php"><i class="fa-solid fa-bag-shopping"></i></a>
                            <p>Bag</p>
                        </li>
                    </ul>
                </aside>
            </section>
        </nav>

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

    <footer class="footer">
        <div class="footer-container">
            <div class="footer-column">
                <h3>ONLINE SHOPPING</h3>
                <a href="#">Men</a>
                <a href="#">Women</a>
                <a href="#">Kids</a>
                <a href="#">Home</a>
                <a href="#">Beauty</a>
                <a href="#">Genz</a>
                <a href="#">Gift Cards</a>
                <a href="#">Myntra Insider</a>

                <h3 class="useful-heading">USEFUL LINKS</h3>
                <a href="#">Blog</a>
                <a href="#">Careers</a>
                <a href="#">Site Map</a>
                <a href="#">Corporate Information</a>
                <a href="#">Whitehat</a>
                <a href="#">Cleartrip</a>
                <a href="#">Myntra Global</a>
            </div>

            <div class="footer-column">
                <h3>CUSTOMER POLICIES</h3>
                <a href="#">Contact Us</a>
                <a href="#">FAQ</a>
                <a href="#">T&C</a>
                <a href="#">Terms Of Use</a>
                <a href="#">Track Orders</a>
                <a href="#">Shipping</a>
                <a href="#">Cancellation</a>
                <a href="#">Privacy policy</a>
                <a href="#">Grievance Redressal</a>
                <a href="#">FSSAI Food Safety</a>
                <a href="#">Connect app</a>
            </div>

            <div class="footer-column app-column">
                <h3>EXPERIENCE MYNTRA APP ON MOBILE</h3>
                <div class="app-buttons">
                    <a href="#"><img src="./assets/googleplay.png" alt="Google Play"></a>
                    <a href="#"><img src="./assets/appstore.png" alt="App Store"></a>
                </div>
                <h3 class="social-heading">KEEP IN TOUCH</h3>
                <div class="social-icons">
                    <a href="#"><i class="fa-brands fa-facebook"></i></a>
                    <a href="#"><i class="fa-brands fa-twitter"></i></a>
                    <a href="#"><i class="fa-brands fa-youtube"></i></a>
                    <a href="#"><i class="fa-brands fa-instagram"></i></a>
                </div>
            </div>

            <div class="footer-column guarantee-column">
                <div class="guarantee-item">

                    <div class="guarantee-icon">
                        <img src="./assets/original.png" alt="">
                    </div>
                    <p>
                        <strong>100% ORIGINAL

                        </strong>
                        <br>guarantee for all<br>products at myntra.com
                    </p>


                </div>

                <div class="guarantee-item">
                    <div class="guarantee-icon return-icon"><img src="./assets/original.png" alt=""></div>
                    <p><strong>Return within 14days</strong><br>of receiving your<br>order</p>
                </div>
            </div>
        </div>

        <div class="popular-searches">
            <div class="popular-title">POPULAR SEARCHES</div>
            <p>
                Makeup <span>|</span>
                Dresses For Girls <span>|</span>
                T-Shirts <span>|</span>
                Sandals <span>|</span>
                Headphones <span>|</span>
                Babydolls <span>|</span>
                Blazers For Men <span>|</span>
                Handbags <span>|</span>
                Ladies Watches <span>|</span>
                Bags <span>|</span>
                Sport Shoes <span>|</span>
                Reebok Shoes <span>|</span>
                Puma Shoes <span>|</span>
                Boxers <span>|</span>
                Wallets <span>|</span>
                Tops <span>|</span>
                Earrings <span>|</span>
                Fastrack Watches <span>|</span>
                Kurtis <span>|</span>
                Nike <span>|</span>
                Smart Watches <span>|</span>
                Titan Watches <span>|</span>
                Designer Blouse <span>|</span>
                Gowns <span>|</span>
                Rings <span>|</span>
                Cricket Shoes <span>|</span>
                Forever 21 <span>|</span>
                Eye Makeup <span>|</span>
                Photo Frames <span>|</span>
                Punjabi Suits <span>|</span>
                Bikini <span>|</span>
                Lipstick <span>|</span>
                Saree <span>|</span>
                Watches <span>|</span>
                Dresses <span>|</span>
                Lehenga <span>|</span>
                Nike Shoes <span>|</span>
                Goggles <span>|</span>
                Bras <span>|</span>
                Suit <span>|</span>
                Chinos <span>|</span>
                Shoes <span>|</span>
                Adidas Shoes <span>|</span>
                Woodland Shoes <span>|</span>
                Jewellery <span>|</span>
                Designers Sarees
            </p>
        </div>

        <div class="footer-bottom">
            <p>In case of any concern, <a href="#">Contact Us</a></p>
            <p>© 2026 www.myntra.com. All rights reserved.</p>
            <p>A Flipkart company</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>

</html>