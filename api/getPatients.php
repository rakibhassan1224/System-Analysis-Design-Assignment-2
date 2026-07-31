<?php
require_once 'db.php';

$pdo = getDbConnection();
$stmt = $pdo->query('SELECT * FROM patients ORDER BY id DESC');
$patients = $stmt->fetchAll();

sendJson(['success' => true, 'data' => $patients]);
