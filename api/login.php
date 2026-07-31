<?php
require_once 'db.php';

header('Content-Type: application/json');

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$username = trim($input['username'] ?? '');
$password = trim($input['password'] ?? '');

if ($username === '' || $password === '') {
    sendJson(['success' => false, 'message' => 'Username and password are required']);
    exit;
}

$pdo = getDbConnection();
$stmt = $pdo->prepare('SELECT * FROM users WHERE username = ? LIMIT 1');
$stmt->execute([$username]);
$user = $stmt->fetch();

if ($user && $user['password'] === $password) {
    sendJson(['success' => true, 'message' => 'Login successful', 'data' => ['username' => $user['username']] ]);
} else {
    sendJson(['success' => false, 'message' => 'Invalid username or password']);
}
