<?php
declare(strict_types=1);

/**
 * Mamta Enterprises — CSRF Token Endpoint
 * Issues a session-bound CSRF token for /api/submit-enquiry.php
 */

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');

$isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
    || (($_SERVER['SERVER_PORT'] ?? null) == 443);

session_set_cookie_params([
    'lifetime' => 0,
    'path'     => '/',
    'secure'   => $isHttps,
    'httponly' => true,
    'samesite' => 'Lax',
]);

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}

if (empty($_SESSION['mamta_csrf_token']) || !is_string($_SESSION['mamta_csrf_token'])) {
    $_SESSION['mamta_csrf_token'] = bin2hex(random_bytes(32));
}

echo json_encode([
    'ok'    => true,
    'token' => $_SESSION['mamta_csrf_token'],
]);
