<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');

if ($_SERVER['REQUEST_METHOD'] !== 'GET' && $_SERVER['REQUEST_METHOD'] !== 'HEAD') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$configPath = '/run/secrets/booking-config.php';
$emailBooking = false;

if (is_readable($configPath)) {
    try {
        /** @var array{to?:string,from?:string} $config */
        $config = require $configPath;
        if (!is_array($config)) {
            $config = [];
        }
        $to = trim($config['to'] ?? '');
        $from = trim($config['from'] ?? '');
        $emailBooking = $to !== '' && $from !== ''
            && filter_var($to, FILTER_VALIDATE_EMAIL)
            && filter_var($from, FILTER_VALIDATE_EMAIL);
    } catch (Throwable $e) {
        $emailBooking = false;
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'HEAD') {
    http_response_code(200);
    exit;
}

echo json_encode([
    'emailBooking' => $emailBooking,
    'whatsapp' => '+447590299765',
    'whatsappUrl' => 'https://wa.me/447590299765',
]);