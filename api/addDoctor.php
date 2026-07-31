<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$pdo = getDbConnection();

$stmt = $pdo->prepare('INSERT INTO doctors (doctor_id, name, department, phone, email) VALUES (?, ?, ?, ?, ?)');
$result = $stmt->execute([
    $input['doctor_id'] ?? '',
    $input['name'] ?? '',
    $input['department'] ?? '',
    $input['phone'] ?? '',
    $input['email'] ?? ''
]);

if ($result) {
    sendJson(['success' => true, 'message' => 'Doctor added successfully']);
} else {
    sendJson(['success' => false, 'message' => 'Unable to add doctor']);
}
