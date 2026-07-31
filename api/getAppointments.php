<?php
require_once 'db.php';

$pdo = getDbConnection();
$stmt = $pdo->query('SELECT * FROM appointments ORDER BY id DESC');
$appointments = $stmt->fetchAll();

sendJson(['success' => true, 'data' => $appointments]);
