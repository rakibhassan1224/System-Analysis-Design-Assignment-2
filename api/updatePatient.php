<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$pdo = getDbConnection();

$stmt = $pdo->prepare('UPDATE patients SET patient_id = ?, name = ?, age = ?, gender = ?, phone = ?, address = ? WHERE id = ?');
$result = $stmt->execute([
    $input['patient_id'] ?? '',
    $input['name'] ?? '',
    $input['age'] ?? '',
    $input['gender'] ?? 'Male',
    $input['phone'] ?? '',
    $input['address'] ?? '',
    $input['id'] ?? 0
]);

if ($result) {
    sendJson(['success' => true, 'message' => 'Patient updated successfully']);
} else {
    sendJson(['success' => false, 'message' => 'Unable to update patient']);
}
