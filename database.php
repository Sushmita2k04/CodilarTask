<?php

$conn = new mysqli(
    "localhost",
    "root",
    "",
    "runn"
);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$email = $_POST['email'];
$password = $_POST['password'];

// Find user by email
$sql = "SELECT * FROM login WHERE email = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows === 1) {

    // User exists
    $user = $result->fetch_assoc();

    // Verify password
    if (password_verify($password, $user['password'])) {

        // Login successful
        header("Location: index.php");
        exit();

    } else {

        echo "Incorrect password";
    }

} else {

    echo "User does not exist";
}

$stmt->close();
$conn->close();

?>