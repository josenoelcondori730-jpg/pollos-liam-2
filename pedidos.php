<?php

require_once 'sesion.php';
header('Content-Type: application/json; charset=utf-8');

function responder(int $codigo, array $datos): void
{
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

function fecha_valida(string $texto): bool
{
    if (!preg_match('/^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}):(\d{2})(?::(\d{2}))?)?$/', $texto, $partes)) {
        return false;
    }
    if (!checkdate((int) $partes[2], (int) $partes[3], (int) $partes[1])) return false;
    if (isset($partes[4]) && $partes[4] !== '') {
        return (int) $partes[4] <= 23
            && (int) $partes[5] <= 59
            && (!isset($partes[6]) || $partes[6] === '' || (int) $partes[6] <= 59);
    }
    return true;
}

function tipos(array $filas): array
{
    foreach ($filas as &$fila) {
        $fila['id'] = (int) $fila['id'];
        $fila['cantidad'] = (int) $fila['cantidad'];
        $fila['entregado'] = (bool) $fila['entregado'];
    }
    unset($fila);
    return $filas;
}

$metodo = $_SERVER['REQUEST_METHOD'];
$accion = $_GET['accion'] ?? '';
if ($metodo === 'GET' || ($metodo === 'POST' && $accion === 'entregar')) exigir_login();
require 'conexion.php';

if ($metodo === 'GET') {
    if ($accion === 'recientes') {
        $consulta = $pdo->query("
            SELECT pe.id, pe.cliente_nombre, pe.cliente_telefono,
                   pr.nombre AS producto, pe.cantidad, pe.ubicacion,
                   pe.fecha_hora_entrega, pe.entregado, pe.creado
            FROM pedidos pe
            JOIN productos pr ON pr.id = pe.producto_id
            ORDER BY pe.creado DESC, pe.id DESC
            LIMIT 50
        ");
        responder(200, tipos($consulta->fetchAll()));
    }

    $base = "
        SELECT pe.id, pe.cliente_nombre, pe.cliente_telefono,
               pr.nombre AS producto, pe.cantidad, pe.ubicacion,
               pe.fecha_hora_entrega, pe.entregado
        FROM pedidos pe
        JOIN productos pr ON pr.id = pe.producto_id
    ";
    if (isset($_GET['cliente'])) {
        $consulta = $pdo->prepare($base . "
            WHERE pe.cliente_nombre LIKE :cliente
            ORDER BY pe.fecha_hora_entrega, pe.id
        ");
        $consulta->bindValue(':cliente', '%' . $_GET['cliente'] . '%');
    } else {
        $fecha = $_GET['fecha'] ?? null;
        if ($fecha !== null && !fecha_valida($fecha)) {
            responder(400, ['error' => 'La fecha tiene que ser AAAA-MM-DD, AAAA-MM-DD HH:MM o AAAA-MM-DD HH:MM:SS']);
        }
        $consulta = $pdo->prepare($base . "
            WHERE DATE(pe.fecha_hora_entrega) = DATE(COALESCE(:fecha, CURDATE()))
              AND pe.entregado = FALSE
            ORDER BY pe.id
        ");
        $consulta->bindValue(':fecha', $fecha, $fecha === null ? PDO::PARAM_NULL : PDO::PARAM_STR);
    }
    $consulta->execute();
    responder(200, tipos($consulta->fetchAll()));
}

if ($metodo === 'POST' && $accion === 'entregar') {
    $id = filter_var($_GET['id'] ?? '', FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
    if ($id === false) responder(400, ['error' => 'Falta el número de pedido']);
    $consulta = $pdo->prepare('UPDATE pedidos SET entregado = TRUE WHERE id = :id AND entregado = FALSE');
    $consulta->execute([':id' => $id]);
    if ($consulta->rowCount() === 0) responder(404, ['error' => 'Ese pedido no existe o ya estaba entregado']);
    responder(200, ['ok' => true]);
}

if ($metodo === 'POST') {
    $datos = json_decode(file_get_contents('php://input'), true);
    if (!is_array($datos)) responder(400, ['error' => 'Los datos no llegaron como JSON']);

    $cliente = is_string($datos['cliente_nombre'] ?? $datos['cliente'] ?? null)
        ? trim($datos['cliente_nombre'] ?? $datos['cliente'])
        : '';
    $telefono = is_string($datos['cliente_telefono'] ?? null) ? trim($datos['cliente_telefono']) : '';
    $ubicacion = is_string($datos['ubicacion'] ?? null) ? trim($datos['ubicacion']) : '';
    $fecha = is_string($datos['fecha_hora_entrega'] ?? $datos['fecha_entrega'] ?? null)
        ? ($datos['fecha_hora_entrega'] ?? $datos['fecha_entrega'])
        : '';

    if ($cliente === '' || mb_strlen($cliente, 'UTF-8') > 100) {
        responder(400, ['error' => 'Escribe un nombre válido (máximo 100 caracteres)', 'campo' => 'cliente_nombre']);
    }
    if ($telefono !== '' && !preg_match('/^[0-9]{7,8}$/', $telefono)) {
        responder(400, ['error' => 'El teléfono debe tener 7 u 8 dígitos', 'campo' => 'cliente_telefono']);
    }
    if ($ubicacion === '') $ubicacion = 'Sin especificar';
    if (mb_strlen($ubicacion, 'UTF-8') > 255) {
        responder(400, ['error' => 'La ubicación no puede superar los 255 caracteres', 'campo' => 'ubicacion']);
    }
    if (($datos['terminos'] ?? false) !== true) {
        responder(400, ['error' => 'Debes aceptar la confirmación del pedido', 'campo' => 'terminos']);
    }
    if (!fecha_valida($fecha)) responder(400, ['error' => 'La fecha de entrega no es válida', 'campo' => 'fecha_hora_entrega']);
    if (substr($fecha, 0, 10) < date('Y-m-d')) {
        responder(400, ['error' => 'La fecha de entrega no puede ser anterior a hoy', 'campo' => 'fecha_hora_entrega']);
    }
    if (!preg_match('/^\d{4}-\d{2}-\d{2} /', $fecha)) {
        $fecha .= ' 00:00:00';
    } elseif (preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/', $fecha)) {
        $fecha .= ':00';
    }

    $lineas = $datos['productos'] ?? null;
    if (!is_array($lineas) && isset($datos['producto_id'], $datos['cantidad'])) {
        $lineas = [['producto_id' => $datos['producto_id'], 'cantidad' => $datos['cantidad']]];
    }
    if (!is_array($lineas) || count($lineas) < 1 || count($lineas) > 20) {
        responder(400, ['error' => 'Selecciona entre 1 y 20 productos', 'campo' => 'productos']);
    }

    $lineasValidas = [];
    foreach ($lineas as $linea) {
        if (!is_array($linea)) responder(400, ['error' => 'El detalle del pedido no es válido', 'campo' => 'productos']);
        $producto = filter_var($linea['producto_id'] ?? '', FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
        $cantidad = filter_var($linea['cantidad'] ?? '', FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 10]]);
        if ($producto === false || $cantidad === false) {
            responder(400, ['error' => 'Cada producto debe tener un identificador y una cantidad válida (1 a 10)', 'campo' => 'productos']);
        }
        $lineasValidas[] = ['producto_id' => $producto, 'cantidad' => $cantidad];
    }

    $consulta = $pdo->prepare('
        INSERT INTO pedidos
            (cliente_nombre, cliente_telefono, producto_id, cantidad, ubicacion, fecha_hora_entrega)
        VALUES
            (:cliente_nombre, :cliente_telefono, :producto_id, :cantidad, :ubicacion, :fecha_hora_entrega)
    ');
    try {
        $pdo->beginTransaction();
        $ids = [];
        foreach ($lineasValidas as $linea) {
            $consulta->execute([
                ':cliente_nombre' => $cliente,
                ':cliente_telefono' => $telefono === '' ? null : $telefono,
                ':producto_id' => $linea['producto_id'],
                ':cantidad' => $linea['cantidad'],
                ':ubicacion' => $ubicacion,
                ':fecha_hora_entrega' => $fecha,
            ]);
            $ids[] = (int) $pdo->lastInsertId();
        }
        $pdo->commit();
    } catch (PDOException $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        if ((int) ($e->errorInfo[1] ?? 0) === 1452) {
            responder(400, ['error' => 'Uno de los productos seleccionados ya no existe', 'campo' => 'productos']);
        }
        error_log($e->getMessage());
        responder(500, ['error' => 'No se pudo guardar el pedido']);
    }
    responder(201, ['ok' => true, 'id' => $ids[0], 'ids' => $ids]);
}

responder(405, ['error' => 'Método no permitido']);
