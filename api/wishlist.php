<?php
// ALWAYS start session first before anything else!
session_start();

header('Content-Type: application/json');

require_once __DIR__ . "/../config/Database.php";
require_once __DIR__ . "/../classes/Auth.php";

$auth = new Auth();
$method = $_SERVER['REQUEST_METHOD'];

// Handle GET request to check user auth status & get active wishlist
if ($method === 'GET') {
    if (!$auth->isLoggedIn()) {
        echo json_encode(["isLoggedIn" => false, "wishlist" => []]);
        exit;
    }

    echo json_encode([
        "isLoggedIn" => true,
        "wishlist" => $auth->getUserWishlist()
    ]);
    exit;
}

// Handle POST request to toggle wishlist
if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $productId = $data['productId'] ?? null;

    if (!$productId) {
        echo json_encode(["success" => false, "message" => "Product ID required"]);
        exit;
    }

    $response = $auth->toggleWishlist((int) $productId);
    echo json_encode($response);
    exit;
}
