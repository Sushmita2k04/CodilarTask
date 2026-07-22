<?php
session_start();
// If user is already logged in, redirect straight to index.php
if (isset($_SESSION['user_id'])) {
    header("Location: index.php");
    exit();
}

$error_message = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    if (isset($_POST['email']) && isset($_POST['password'])) {

        $conn = new mysqli("localhost", "root", "", "runn");

        if ($conn->connect_error) {
            die("Connection failed: " . $conn->connect_error);
        }

        $email = trim($_POST['email']);
        $password = $_POST['password'];

        $sql = "SELECT * FROM login WHERE email = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();

    // Verify password
    if (password_verify($password, $user['password'])) {

        // Create login session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['user_email'] = $user['email'];

        // User is logged in
        $isLoggedIn = true;

        // Redirect to homepage
        header("Location: index.php");
        exit();

    } else {
        $error_message = "Incorrect password! Please try again.";
    }
} else {
            // User does not exist -> Redirect to register.php
            header("Location: register.php");
            exit();
        }

        $stmt->close();
        $conn->close();
    }
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Online Shopping</title>
    <link rel="stylesheet" href="login.css">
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
                    <a href="index.php"><img src="./assets/logo.png" alt="logo" ></a>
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
            <p class="help-text" style="margin-top:20px;">Don't have an account? <a href="register.php">Create Account</a></p>
        </section>
    </main>

</body>

</html>