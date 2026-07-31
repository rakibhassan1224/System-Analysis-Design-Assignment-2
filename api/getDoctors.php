<?php
require_once 'db.php';

$pdo = getDbConnection();
$stmt = $pdo->query('SELECT * FROM doctors ORDER BY id DESC');
$doctors = $stmt->fetchAll();

sendJson(['success' => true, 'data' => $doctors]);
