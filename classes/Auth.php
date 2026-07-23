<?php

require_once __DIR__ . "/../config/Database.php";

class Auth
{

    private mysqli $db;

    public function __construct()
    {
        $database = new Database();
        $this->db = $database->getConnection();
    }

    // Check whether user is logged in
    public function isLoggedIn(): bool
    {
        return isset($_SESSION['user_id']);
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