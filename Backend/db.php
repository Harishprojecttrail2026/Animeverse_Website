<?php
// db.php - Database connection and auto-initialization for AnimeVerse

// Define the path to the SQLite database file
$db_file = __DIR__ . '/animeverse.db';

try {
    // Create (or open) the SQLite database connection using PDO
    $pdo = new PDO("sqlite:" . $db_file);
    
    // Set error mode to exceptions to catch errors gracefully
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Set fetch mode to associative arrays by default
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    // Initialize the database structure if it's new
    $createTableQuery = "
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    ";
    $pdo->exec($createTableQuery);

    // Seed a default user if the table is empty
    $checkUsers = $pdo->query("SELECT COUNT(*) as count FROM users")->fetch();
    if ($checkUsers['count'] == 0) {
        $defaultUsername = 'ZenithHunter';
        $defaultEmail = 'guest@animeverse.com';
        $defaultPassword = 'password'; // Plain password for user reference
        $hashedPassword = password_hash($defaultPassword, PASSWORD_DEFAULT);

        $stmt = $pdo->prepare("INSERT INTO users (username, email, password) VALUES (:username, :email, :password)");
        $stmt->execute([
            ':username' => $defaultUsername,
            ':email' => $defaultEmail,
            ':password' => $hashedPassword
        ]);
    }

} catch (PDOException $e) {
    // Return a JSON error if the connection fails
    header('Content-Type: application/json; charset=utf-8');
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Database connection failed: ' . $e->getMessage()
    ]);
    exit;
}
