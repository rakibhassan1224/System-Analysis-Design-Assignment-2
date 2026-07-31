<?php
require_once 'db.php';

$pdo = getDbConnection();
$patients = $pdo->query('SELECT COUNT(*) AS count FROM patients')->fetchColumn();
$doctors = $pdo->query('SELECT COUNT(*) AS count FROM doctors')->fetchColumn();
$appointments = $pdo->query('SELECT COUNT(*) AS count FROM appointments')->fetchColumn();
$departments = $pdo->query('SELECT COUNT(DISTINCT department) AS count FROM doctors')->fetchColumn();

sendJson([
    'success' => true,
    'data' => [
        'patients' => (int)$patients,
        'doctors' => (int)$doctors,
        'appointments' => (int)$appointments,
        'departments' => (int)$departments
    ]
]);
