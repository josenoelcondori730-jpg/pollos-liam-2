<?php

require_once 'sesion.php';
header('Content-Type: application/json; charset=utf-8');

function responder_login(int $codigo, array $datos): void
{
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

$metodo = $_SERVER['REQUEST_METHOD'];
if ($metodo === 'GET') {
    responder_login(200, isset($_SESSION['usuario']['id'])
        ? ['autenticado' => true, 'usuario' => $_SESSION['usuario']]
        : ['autenticado' => false]);
}
if ($metodo !== 'POST') {
    header('Allow: GET, POST');
    responder_login(405, ['error' => 'Método no permitido']);
}

$datos = json_decode(file_get_contents('php://input'), true);
if (!is_array($datos)) responder_login(400, ['error' => 'Solicitud no válida']);
if (($datos['accion'] ?? '') === 'cerrar-sesion') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $parametros = session_get_cookie_params();
        setcookie(session_name(), '', [
            'expires' => time() - 42000,
            'path' => $parametros['path'],
            'domain' => $parametros['domain'],
            'secure' => $parametros['secure'],
            'httponly' => $parametros['httponly'],
            'samesite' => 'Strict',
        ]);
    }
    session_destroy();
    responder_login(200, ['ok' => true]);
}

$usuarioIngresado = is_string($datos['usuario'] ?? null) ? trim($datos['usuario']) : '';
$contrasena = is_string($datos['contrasena'] ?? null) ? $datos['contrasena'] : '';
if ($usuarioIngresado === '' || $contrasena === '' || strlen($usuarioIngresado) > 50) {
    responder_login(401, ['error' => 'Usuario o contraseña incorrectos']);
}

require 'conexion.php';
try {
    $consulta = $pdo->prepare('
        SELECT id, nombre, usuario, password_hash
        FROM usuarios
        WHERE usuario = :usuarioIngresado AND activo = TRUE
        LIMIT 1
    ');
    $consulta->execute([':usuarioIngresado' => $usuarioIngresado]);
    $cuenta = $consulta->fetch();
} catch (PDOException $e) {
    error_log('Error al consultar usuario para iniciar sesión: ' . $e->getMessage());
    responder_login(500, ['error' => 'No se pudo iniciar sesión. Inténtalo más tarde']);
}

if (!$cuenta || !password_verify($contrasena, $cuenta['password_hash'])) {
    responder_login(401, ['error' => 'Usuario o contraseña incorrectos']);
}
session_regenerate_id(true);
$_SESSION['usuario'] = [
    'id' => (int) $cuenta['id'],
    'nombre' => $cuenta['nombre'],
    'usuario' => $cuenta['usuario'],
];
responder_login(200, ['ok' => true, 'usuario' => $_SESSION['usuario']]);