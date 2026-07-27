<?php
// MUST be the very first line before ANY html or echo!
session_start();

require_once "classes/Auth.php";

$auth = new Auth();

// 1. If already logged in, redirect straight to index.php
if ($auth->isLoggedIn()) {
    header("Location: index.php");
    exit();
}

$error_message = "";

// 2. Handle POST request from the login form
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    // Call login method from Auth.php
    $result = $auth->login($email, $password);

    if ($result['success']) {
        // Set flash message for index page
        $_SESSION['status_message'] = "Logged in successfully!";

        // Redirect to main page
        header("Location: index.php");
        exit();
    } else {
        // Capture error message ("User does not exist!" or "Incorrect password!")
        $error_message = $result['message'];
    }
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Online Shopping</title>
    <link rel="stylesheet" href="style/login.css">
    <link rel="stylesheet" href="style/loginRegisterNav.css">
    <link rel="shortcut icon" href="./assets/logo.png" type="image/x-icon">
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
    <style>
        .error-msg {
            color: #d9534f;
            font-size: 11px;
            margin-bottom: 12px;
            font-weight: 600;
        }
    </style>
</head>

<body>
    <nav class="navbar">
        <section class="logo">
            <picture>
                <figure>
                    <a href="index.php"><img src="./assets/logo.png" alt="logo"></a>
                </figure>
            </picture>
        </section>
        <section class="navigation">
            <ul>
                <li><a href="#">MEN</a></li>
                <li><a href="#">WOMEN</a></li>
                <li><a href="#">KIDS</a></li>
                <li><a href="#">HOME LIVING</a></li>
                <li><a href="#">STUDIO</a></li>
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
                    <li><a href="#"><i class="fa-regular fa-heart"></i></a>
                        <p>Wishlist</p>
                    </li>
                    <li><a href="#"><i class="fa-solid fa-bag-shopping"></i></a>
                        <p>Bag</p>
                    </li>
                </ul>
            </aside>
        </section>
    </nav>

    <main class="login-page">
        <section class="login-card">
            <h1>Login to your Account</h1>

            <?php if (!empty($error_message)): ?>
                <div class="error-msg"><?php echo $error_message; ?></div>
            <?php endif; ?>

            <form action="login.php" method="POST">
                <input type="email" id="email" name="email" placeholder="Email*" required>
                <input type="password" id="password" name="password" placeholder="Password*" required>
                <button type="submit" name="login">LOGIN</button>
            </form>

            <p class="help-text">Forgot your password? <a href="#">reset here</a></p>
            <p class="help-text">Have trouble logging in? <a href="#">Get Help</a></p>
            <p class="help-text" style="margin-top:20px;">Don't have an account? <a href="register.php">Create
                    Account</a></p>
        </section>
    </main>

</body>

</html>