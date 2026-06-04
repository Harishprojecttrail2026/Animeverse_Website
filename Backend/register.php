<?php
// register.php - Secure registration (Sign Up) endpoint for AnimeVerse

// Start session to manage user state
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Set JSON headers
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *'); // Enable CORS for development
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, OPTIONS');

// Handle preflight CORS requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Only allow POST requests for registration
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Method Not Allowed. Use POST.'
    ]);
    exit;
}

// Include database connection
require_once __DIR__ . '/db.php';

// Retrieve and decode input payload (supports JSON and regular POST form data)
$contentType = isset($_SERVER["CONTENT_TYPE"]) ? trim($_SERVER["CONTENT_TYPE"]) : '';
$data = [];

if (stripos($contentType, 'application/json') !== false) {
    $content = trim(file_get_contents("php://input"));
    $data = json_decode($content, true);
    if (!is_array($data)) {
        $data = [];
    }
} else {
    $data = $_POST;
}

// Extract and sanitize input fields
$username = isset($data['signupName']) ? trim($data['signupName']) : (isset($data['username']) ? trim($data['username']) : '');
$email = isset($data['signupEmail']) ? trim($data['signupEmail']) : (isset($data['email']) ? trim($data['email']) : '');
$password = isset($data['signupPassword']) ? $data['signupPassword'] : (isset($data['password']) ? $data['password'] : '');

// Validation
if (empty($username) || empty($email) || empty($password)) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Nickname, email address, and password are required.'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Please provide a valid email address.'
    ]);
    exit;
}

try {
    // Check if email already exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE LOWER(email) = LOWER(:email) LIMIT 1");
    $stmt->execute([':email' => $email]);
    if ($stmt->fetch()) {
        http_response_code(409); // Conflict
        echo json_encode([
            'status' => 'error',
            'message' => 'Email address is already registered.'
        ]);
        exit;
    }

    // Hash the password securely using the standard bcrypt algorithm
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Insert new user record
    $stmt = $pdo->prepare("INSERT INTO users (username, email, password) VALUES (:username, :email, :password)");
    $stmt->execute([
        ':username' => $username,
        ':email' => $email,
        ':password' => $hashedPassword
    ]);

    $newUserId = $pdo->lastInsertId();

    // Secure session storage to auto-login the registered user
    $_SESSION['user_id'] = $newUserId;
    $_SESSION['username'] = $username;
    $_SESSION['email'] = $email;

    http_response_code(201); // Created
    echo json_encode([
        'status' => 'success',
        'message' => 'Account created successfully! Welcome to the guild.',
        'user' => [
            'user_id' => 'user_' . $newUserId,
            'name' => $username,
            'email' => $email
        ]
    ]);
    exit;

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Registration failed due to database error: ' . $e->getMessage()
    ]);
    exit;
}
