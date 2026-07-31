<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$pdo = getDbConnection();

$stmt = $pdo->prepare('UPDATE doctors SET doctor_id = ?, name = ?, department = ?, phone = ?, email = ? WHERE id = ?');
$result = $stmt->execute([
    $input['doctor_id'] ?? '',
    $input['name'] ?? '',
    $input['department'] ?? '',
    $input['phone'] ?? '',
    $input['email'] ?? '',
    $input['id'] ?? 0
]);

if ($result) {
    sendJson(['success' => true, 'message' => 'Doctor updated successfully']);
} else {
    sendJson(['success' => false, 'message' => 'Unable to update doctor']);
}
