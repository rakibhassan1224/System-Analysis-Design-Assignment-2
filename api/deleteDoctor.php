<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$pdo = getDbConnection();
$stmt = $pdo->prepare('DELETE FROM doctors WHERE id = ?');
$result = $stmt->execute([$input['id'] ?? 0]);

if ($result) {
    sendJson(['success' => true, 'message' => 'Doctor deleted successfully']);
} else {
    sendJson(['success' => false, 'message' => 'Unable to delete doctor']);
}
