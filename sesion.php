<?php

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_name('pollos_liam_sesion');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    session_start();
}

function exigir_login(): void
{
    if (isset($_SESSION['usuario']['id'])) return;
    http_response_code(401);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Debes iniciar sesión para acceder a este recurso'], JSON_UNESCAPED_UNICODE);
    exit;
}