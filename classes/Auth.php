<?php

require_once __DIR__ . "/../config/Database.php";

class Auth
{
    private mysqli $db;

    public function __construct()
    {
        // Automatically start session if not started
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        $database = new Database();
        $this->db = $database->getConnection();
    }

    // Check whether user is logged in
    public function isLoggedIn(): bool
    {
        return isset($_SESSION['user_id']) && !empty($_SESSION['user_id']);
    }

    // Get current user ID
    public function getUserId(): ?int
    {
        return $_SESSION['user_id'] ?? null;
    }

    // Register user
    public function register(string $email, string $password): array
    {
        $sql = "SELECT email FROM login WHERE email = ?";
        $stmt = $this->db->prepare($sql);
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $stmt->store_result();

        if ($stmt->num_rows > 0) {
            return [
                "success" => false,
                "message" => "Email is already registered!"
            ];
        }

        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

        $sql = "INSERT INTO login (email, password) VALUES (?, ?)";
        $stmt = $this->db->prepare($sql);
        $stmt->bind_param("ss", $email, $hashedPassword);

        if ($stmt->execute()) {
            // Create login session after successful registration
            $_SESSION['user_id'] = $stmt->insert_id;
            $_SESSION['user_email'] = $email;

            return [
                "success" => true,
                "message" => "Registration successful"
            ];
        }

        return [
            "success" => false,
            "message" => "Registration failed!"
        ];
    }

    // Login user
    public function login(string $email, string $password): array
    {
        $sql = "SELECT * FROM login WHERE email = ?";
        $stmt = $this->db->prepare($sql);
        $stmt->bind_param("s", $email);
        $stmt->execute();

        $result = $stmt->get_result();

        if ($result->num_rows !== 1) {
            return [
                "success" => false,
                "message" => "User does not exist!"
            ];
        }

        $user = $result->fetch_assoc();

        if (password_verify($password, $user['password'])) {
            // Create login session
            $_SESSION['user_id'] = $user['user_id'];
            $_SESSION['user_email'] = $user['email'];

            return [
                "success" => true,
                "message" => "Login successful"
            ];
        }

        return [
            "success" => false,
            "message" => "Incorrect password!"
        ];
    }

    // Toggle wishlist item (Accepts string or int for productId)
    public function toggleWishlist($productId): array
    {
        if (!$this->isLoggedIn()) {
            return [
                "success" => false,
                "message" => "Unauthorized",
                "redirect" => "login.php"
            ];
        }

        $userId = (int) $_SESSION['user_id'];
        $productId = (string) $productId;

        // 1. Check existing record
        $checkSql = "SELECT id FROM wishlist WHERE user_id = ? AND product_id = ?";
        $stmt = $this->db->prepare($checkSql);
        if (!$stmt) {
            return ["success" => false, "message" => "Prepare failed: " . $this->db->error];
        }
        $stmt->bind_param("is", $userId, $productId);
        $stmt->execute();
        $result = $stmt->get_result();
        if ($result->num_rows > 0) {
            // Delete Record
            $deleteSql = "DELETE FROM wishlist WHERE user_id = ? AND product_id = ?";
            $delStmt = $this->db->prepare($deleteSql);
            $delStmt->bind_param("is", $userId, $productId);

            if (!$delStmt->execute()) {
                return ["success" => false, "message" => "Delete query error: " . $delStmt->error];
            }

            return [
                "success" => true,
                "action" => "removed",
                "wishlist" => $this->getUserWishlist()
            ];
        } else {
            // Insert Record
            $insertSql = "INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)";
            $insStmt = $this->db->prepare($insertSql);
            $insStmt->bind_param("is", $userId, $productId);

            if (!$insStmt->execute()) {
                // THIS WILL SHOW YOU EXACTLY WHY MYSQL REJECTED THE INSERT
                return ["success" => false, "message" => "Insert query error: " . $insStmt->error];
            }

            return [
                "success" => true,
                "action" => "added",
                "wishlist" => $this->getUserWishlist()
            ];
        }
    }

    // Get array of product IDs in user's wishlist
    public function getUserWishlist(): array
    {
        if (!$this->isLoggedIn()) {
            return [];
        }

        $userId = $_SESSION['user_id'];
        $sql = "SELECT product_id FROM wishlist WHERE user_id = ?";
        $stmt = $this->db->prepare($sql);
        $stmt->bind_param("i", $userId);
        $stmt->execute();
        $result = $stmt->get_result();

        $wishlist = [];
        while ($row = $result->fetch_assoc()) {
            $wishlist[] = (string) $row['product_id'];
        }

        return $wishlist;
    }

    // Logout user
    public function logout(): void
    {
        $_SESSION = [];

        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();

            setcookie(
                session_name(),
                '',
                time() - 42000,
                $params["path"],
                $params["domain"],
                $params["secure"],
                $params["httponly"]
            );
        }

        session_destroy();
    }

    // Get logged-in user's email
    public function getUserEmail(): ?string
    {
        return $_SESSION['user_email'] ?? null;
    }
}