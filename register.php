<?php
session_start();
require_once "classes/Auth.php";
$auth = new Auth();
// Already logged in?
if ($auth->isLoggedIn()) {

    header("Location: index.php");

    exit();
}
$error_message = "";
if (
    $_SERVER["REQUEST_METHOD"]
    === "POST"
) {
    $email = trim($_POST['email']);
    $password = $_POST['password'];
    $result =
        $auth->register(
            $email,
            $password
        );
    if ($result['success']) {

        header(
            "Location: index.php"
        );

        exit();
    }
    $error_message = $result['message'];
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register - Online Shopping</title>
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

        .terms-box {
            display: flex;
            align-items: center;
            gap: 8px;
            margin: 12px 0;
            font-size: 11px;
            color: #777;
        }

        .terms-box input[type="checkbox"] {
            height: 15px;
            width: 15px;
            accent-color: #FF3F6C;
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
                    <li><a href="login.php"><i class="fa-regular fa-user"></i></a>
                        <p>Profile</p>
                    </li>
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
            <h1>Create Account</h1>
            <p class="description">Create your account using your email ID</p>

            <?php if (!empty($error_message)): ?>
                <div class="error-msg"><?php echo $error_message; ?></div>
            <?php endif; ?>

            <form action="register.php" method="POST">
                <input type="email" name="email" placeholder="Email Address*" required>
                <input type="password" name="password" placeholder="Password*" required>

                <div class="terms-box">
                    <input type="checkbox" id="terms" required>
                    <label for="terms">By continuing, I agree to Terms & Privacy Policy</label>
                </div>

                <button type="submit">CREATE ACCOUNT</button>
            </form>

            <p class="help-text">Already have an account? <a href="login.php">Login here</a></p>
        </section>
    </main>

</body>

</html>