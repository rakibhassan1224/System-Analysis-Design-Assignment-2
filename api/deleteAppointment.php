<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$pdo = getDbConnection();
$stmt = $pdo->prepare('DELETE FROM appointments WHERE id = ?');
$result = $stmt->execute([$input['id'] ?? 0]);

if ($result) {
    sendJson(['success' => true, 'message' => 'Appointment deleted successfully']);
} else {
    sendJson(['success' => false, 'message' => 'Unable to delete appointment']);
}
