<?php

require_once 'sesion.php';
exigir_login();
require 'conexion.php';
header('Content-Type: application/json; charset=utf-8');

try {
    $consulta = $pdo->query("
        SELECT
            COUNT(*) AS pedidos,
            COALESCE(SUM(CASE WHEN pe.entregado = FALSE THEN 1 ELSE 0 END), 0) AS pendientes,
            COALESCE(SUM(CASE WHEN pe.entregado = TRUE THEN 1 ELSE 0 END), 0) AS entregados,
            COALESCE(SUM(pe.cantidad * pr.precio), 0) AS total_estimado
        FROM pedidos pe
        JOIN productos pr ON pr.id = pe.producto_id
        WHERE DATE(pe.creado) = CURDATE()
    ");
    $resumen = $consulta->fetch();
    echo json_encode([
        'fecha' => date('Y-m-d'),
        'pedidos' => (int) $resumen['pedidos'],
        'pendientes' => (int) $resumen['pendientes'],
        'entregados' => (int) $resumen['entregados'],
        'total_estimado' => (float) $resumen['total_estimado'],
    ], JSON_UNESCAPED_UNICODE);
} catch (PDOException $e) {
    error_log('Error al consultar el resumen diario: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['error' => 'No se pudo cargar el resumen del día'], JSON_UNESCAPED_UNICODE);
}