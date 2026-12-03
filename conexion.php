<?php

$host = getenv('DB_HOST');
$host = $host === false || $host === '' ? '127.0.0.1' : $host;

$puerto = getenv('DB_PORT');
$puerto = $puerto === false || $puerto === '' ? '3306' : $puerto;

$base = getenv('DB_NAME');
$base = $base === false || $base === '' ? 'pollos_liam' : $base;

$usuario = getenv('DB_USER');
$usuario = $usuario === false || $usuario === '' ? 'root' : $usuario;

$clave = getenv('DB_PASS');
$clave = $clave === false ? '' : $clave;

$dsn = "mysql:host=$host;port=$puerto;dbname=$base;charset=utf8mb4";

$opciones = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $usuario, $clave, $opciones);
} catch (PDOException $e) {
    error_log('Error de conexión MySQL: ' . $e->getMessage());
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'error' => 'No se pudo conectar a MySQL. Verifica que MySQL esté iniciado en XAMPP y que exista la base de datos pollos_liam.',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}
