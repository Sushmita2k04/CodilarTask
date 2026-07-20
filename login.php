<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $email = $_POST['email'];
    $password = $_POST['password'];

    // echo "<div class='response'>";
    // echo "<h2>Your Details</h2>";
    // echo "Email: " . $email . "<br>";
    // echo "Password: " . $password . "<br>";
    // echo "</div>";

    include("database.php");
}

?>

<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>PHP Form</title>
    <link rel="stylesheet" href="./login.css">

</head>

<body>
<div class="container-login">
    <nav class="nav">

        <div class="nav-left">

            <div class="logo">
                <img src="./assets/logo.jpg" alt="logo">
            </div>

            <ul class="nav-links">

                <li><a href="#">MEN</a></li>
                <li><a href="#">WOMEN</a></li>
                <li><a href="#">KIDS</a></li>
                <li><a href="#">HOME LIVING</a></li>
                <li>
                    <a href="#" id="parent">STUDIO</a>
                    <span id="child">NEW</span>
                </li>

            </ul>

        </div>


        <div class="nav-right">

            <div class="search-box">

                <img
                    src="./assets/search-interface-symbol.png"
                    alt="Search"
                >

                <input
                    type="text"
                    placeholder="Search for products, brands and more"
                >

            </div>
 <div class="nav-item">
                    <img src="./assets/person.png" alt="Profile">
                    <p>Profile</p>
                </div>

                <div class="nav-item">
                    <img src="./assets/heart.png" alt="Wishlist">
                    <p>Wishlist</p>
                </div>

                <div class="nav-item">
                    <img src="./assets/shopping-bag.png" alt="Bag">
                    <p>Bag</p>
                </div>
            </div>  

        </div>

    </nav>
 <main class="login-page">

        <div class="login-card">

        
            <div class="login-form">

                <h1>Login to your account</h1>

        

                <form action="login.php" method="POST" >


                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email or Mobile Number*"
                        required
                    > 

                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Password*"
                        required
                    
                        
                    >


                    <button type="submit">
                        LOGIN
                    </button>

                </form>


                <p class="signup-text">
                    forgot your password?

                    <a href="#">
                        Reset here
                    </a>

                </p>
                <p class="signup-text">

                    Have trouble in logging in?

                    <a href="#">
                        Get help
                    </a>

                </p>

            </div>

        </div>

    </main>


    </div>

</body>

</html>