<?php
session_start();

// Protection: Redirect unauthenticated users
if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit();
}

$userEmail = $_SESSION['user_email'];
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Account</title>
    <link rel="stylesheet" href="index.css">
    <link rel="shortcut icon" href="./assets/logo.png" type="image/x-icon">
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" />
    <style>
        .account-container {
            max-width: 800px;
            margin: 120px auto 40px;
            padding: 30px;
            background: #fff;
            box-shadow: 0 2px 10px rgba(0,0,0,0.08);
            border-radius: 4px;
        }
        .account-header {
            border-bottom: 1px solid #ebe8e8;
            padding-bottom: 15px;
            margin-bottom: 25px;
        }
        .account-menu {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
        }
        .menu-card {
            border: 1px solid #ebe8e8;
            padding: 20px;
            border-radius: 4px;
            text-decoration: none;
            color: #25272f;
            display: flex;
            align-items: center;
            gap: 15px;
            transition: border-color 0.2s;
        }
        .menu-card:hover {
            border-color: #FF3F6C;
        }
        .menu-card i {
            font-size: 24px;
            color: #FF3F6C;
        }
    </style>
</head>

<body>

    <main class="account-container">
        <div class="account-header">
            <h2>Account Details</h2>
            <p style="color: #777; font-size: 14px; margin-top: 5px;">
                Logged in as: <strong><?php echo htmlspecialchars($userEmail); ?></strong>
            </p>
        </div>

        <div class="account-menu">
            <a href="#" class="menu-card">
                <i class="fa-solid fa-box-open"></i>
                <div>
                    <h4>Orders</h4>
                    <p style="font-size:12px; color:#777;">Check order status & history</p>
                </div>
            </a>

            <a href="#" class="menu-card">
                <i class="fa-regular fa-heart"></i>
                <div>
                    <h4>Wishlist</h4>
                    <p style="font-size:12px; color:#777;">Your saved items</p>
                </div>
            </a>

            <a href="index.php" class="menu-card">
                <i class="fa-solid fa-house"></i>
                <div>
                    <h4>Home Page</h4>
                    <p style="font-size:12px; color:#777;">Return to home store</p>
                </div>
            </a>

            <a href="logout.php" class="menu-card">
                <i class="fa-solid fa-right-from-bracket"></i>
                <div>
                    <h4>Logout</h4>
                    <p style="font-size:12px; color:#777;">Sign out from your account</p>
                </div>
            </a>
        </div>
    </main>

</body>

</html>