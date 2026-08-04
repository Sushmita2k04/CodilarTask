<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Wishlist</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style/index.css">
    <link rel="stylesheet" href="style/navbar.css">
    <link rel="stylesheet" href="style/products.css">
    <link rel="stylesheet" href="style/footer.css">
    <link rel="stylesheet" href="style/wishlist.css">
</head>

<body>
    <?php
    include 'navbar.php';
    ?>

    <div class="wishlist-header">
        My Wishlist <span id="item-count">0 items</span>
    </div>

    <div class="wishlist-grid" id="wishlist-grid">

    </div>

    <?php
    include 'footer.php';
    ?>
    <!-- JS SCRIPTS LOADED BEFORE CLOSING BODY TAG -->
    <script src="script.js"></script>
    <script src="products.js"></script>
</body>

</html>