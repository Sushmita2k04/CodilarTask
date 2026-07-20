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

// Convert password into a hash
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

$sql = "INSERT INTO login (email, password)
        VALUES ('$email', '$hashedPassword')";

if ($conn->query($sql) === TRUE) {
    header("Location: index.html");
    exit();

} else {
    echo "<p>Error: " . $conn->error . "</p>";
}

$conn->close();

?>