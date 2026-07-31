<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true) ?? [];
$pdo = getDbConnection();

$stmt = $pdo->prepare('INSERT INTO patients (patient_id, name, age, gender, phone, address) VALUES (?, ?, ?, ?, ?, ?)');
$result = $stmt->execute([
    $input['patient_id'] ?? '',
    $input['name'] ?? '',
    $input['age'] ?? '',
    $input['gender'] ?? 'Male',
    $input['phone'] ?? '',
    $input['address'] ?? ''
]);

if ($result) {
    sendJson(['success' => true, 'message' => 'Patient added successfully']);
} else {
    sendJson(['success' => false, 'message' => 'Unable to add patient']);
}
