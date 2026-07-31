<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$pdo = getDbConnection();

$stmt = $pdo->prepare('UPDATE appointments SET appointment_id = ?, patient_name = ?, doctor_name = ?, appointment_date = ?, appointment_time = ?, status = ? WHERE id = ?');
$result = $stmt->execute([
    $input['appointment_id'] ?? '',
    $input['patient_name'] ?? '',
    $input['doctor_name'] ?? '',
    $input['appointment_date'] ?? '',
    $input['appointment_time'] ?? '',
    $input['status'] ?? 'Scheduled',
    $input['id'] ?? 0
]);

if ($result) {
    sendJson(['success' => true, 'message' => 'Appointment updated successfully']);
} else {
    sendJson(['success' => false, 'message' => 'Unable to update appointment']);
}
