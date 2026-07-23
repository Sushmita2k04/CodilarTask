<?php

session_start();

require_once "classes/Auth.php";


$auth = new Auth();

$auth->logout();

$_SESSION['status_message'] = "Logged out successfully!";
header(
    "Location: login.php"
);

exit();