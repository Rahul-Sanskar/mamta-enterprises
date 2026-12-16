<?php
declare(strict_types=1);

/**
 * Mamta Enterprises — Production PHP Enquiry Endpoint
 * Route: POST /api/submit-enquiry.php
 *
 * Security & Reliability Features:
 * - POST-only enforcement
 * - Session-bound CSRF validation
 * - Honeypot spam trap
 * - Per-IP file-based rate limiting (max 5 submissions / 15 min)
 * - Duplicate submission guard (3-minute payload fingerprint window)
 * - Strict server-side validation & email header-injection prevention
 * - Formatted HTML + plain-text email with IST/UTC timestamp
 * - Validated Reply-To header
 * - PHPMailer SMTP (preferred via Composer), built-in SMTP TLS/SSL fallback, or native mail()
 */

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');

function respond(int $statusCode, array $payload): void
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function str_len_utf8(string $s): int
{
    return function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);
}

function str_sub_utf8(string $s, int $start, int $length): string
{
    return function_exists('mb_substr') ? mb_substr($s, $start, $length, 'UTF-8') : substr($s, $start, $length);
}

function clean_single_line(?string $val, int $maxLen = 200): string
{
    $s = trim((string) $val);
    // Strip CR, LF, NUL to prevent header injection
    $s = str_replace(["\r", "\n", "\0"], ' ', $s);
    $s = preg_replace('/\s+/', ' ', $s);
    $s = is_string($s) ? $s : '';
    return str_sub_utf8($s, 0, $maxLen);
}

function clean_multiline(?string $val, int $maxLen = 3000): string
{
    $s = trim((string) $val);
    $s = str_replace("\0", '', $s);
    $s = str_replace(["\r\n", "\r"], "\n", $s);
    return str_sub_utf8($s, 0, $maxLen);
}

function escape_html(string $val): string
{
    return htmlspecialchars($val, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function load_mail_config(): array
{
    $defaults = [
        'MAIL_HOST'       => getenv('MAIL_HOST') ?: '',
        'MAIL_PORT'       => (int) (getenv('MAIL_PORT') ?: 587),
        'MAIL_USERNAME'   => getenv('MAIL_USERNAME') ?: '',
        'MAIL_PASSWORD'   => getenv('MAIL_PASSWORD') ?: '',
        'MAIL_FROM'       => getenv('MAIL_FROM') ?: 'info@mamtaenterprisess.com',
        'MAIL_TO'         => getenv('MAIL_TO') ?: 'info@mamtaenterprisess.com',
        'MAIL_ENCRYPTION' => getenv('MAIL_ENCRYPTION') ?: 'tls',
    ];

    // Priority 1: Config outside public web root (recommended for production)
    $outsideConfig = dirname(__DIR__, 2) . '/mamta-mail-config.php';
    // Priority 2: Protected local config file (blocked from HTTP via .htaccess)
    $localConfig = dirname(__DIR__) . '/config/mail.config.php';

    foreach ([$outsideConfig, $localConfig] as $file) {
        if (is_file($file) && is_readable($file)) {
            $loaded = require $file;
            if (is_array($loaded)) {
                $defaults = array_merge($defaults, $loaded);
                break;
            }
        }
    }

    $defaults['MAIL_PORT'] = (int) ($defaults['MAIL_PORT'] ?: 587);
    return $defaults;
}

// 1. Accept POST requests only
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, [
        'ok'    => false,
        'error' => 'Method not allowed. Please submit enquiries via POST.',
    ]);
}

// Start hardened session for CSRF validation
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

// 2. Honeypot spam field check (must remain blank)
$honeypot = trim((string) ($_POST['website'] ?? ''));
if ($honeypot !== '') {
    respond(400, [
        'ok'    => false,
        'error' => 'Spam check failed. Submission rejected.',
    ]);
}

// 3. CSRF token check
$submittedCsrf = (string) ($_POST['csrf_token'] ?? '');
$sessionCsrf   = (string) ($_SESSION['mamta_csrf_token'] ?? '');
if ($sessionCsrf === '' || $submittedCsrf === '' || !hash_equals($sessionCsrf, $submittedCsrf)) {
    respond(403, [
        'ok'    => false,
        'error' => 'Security token expired or invalid. Please refresh the page and try again.',
    ]);
}

// 4. Basic IP-based rate limiting (max 5 requests per 15 minutes)
$storageDir = dirname(__DIR__) . '/storage/rate_limit';
if (!is_dir($storageDir)) {
    @mkdir($storageDir, 0750, true);
}

$clientIp = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$ipHash   = hash('sha256', $clientIp);
$rateFile = $storageDir . '/ip_' . $ipHash . '.json';
$now      = time();
$window   = 900; // 15 minutes
$maxHits  = 5;

$hits = [];
if (is_file($rateFile)) {
    $decoded = json_decode((string) @file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        $hits = array_values(array_filter($decoded, function ($ts) use ($now, $window) {
            return is_int($ts) && ($now - $ts) < $window;
        }));
    }
}

if (count($hits) >= $maxHits) {
    respond(429, [
        'ok'    => false,
        'error' => 'Too many enquiry submissions from your network. Please wait 15 minutes or call +91 9457213893 directly.',
    ]);
}

// 5. Collect & sanitize fields
$fullName        = clean_single_line($_POST['full_name'] ?? '', 120);
$company         = clean_single_line($_POST['company'] ?? '', 150);
$email           = clean_single_line($_POST['email'] ?? '', 160);
$phone           = clean_single_line($_POST['phone'] ?? '', 40);
$country         = clean_single_line($_POST['country'] ?? '', 80);
$productCategory = clean_single_line($_POST['product_category'] ?? '', 80);
$orderQuantity   = clean_single_line($_POST['order_quantity'] ?? '', 80);
$attachedStyles  = clean_single_line($_POST['attached_styles'] ?? '', 600);
$message         = clean_multiline($_POST['message'] ?? '', 3000);

$allowedCategories = ["Women's Wear", "Men's Wear", "Kids' Wear", 'Knits', 'Other'];

// 6. Strict server-side validation
$fieldErrors = [];

if (str_len_utf8($fullName) < 2) {
    $fieldErrors['enq-name'] = 'Please enter your full name (at least 2 characters).';
}
if (str_len_utf8($company) < 2) {
    $fieldErrors['enq-company'] = 'Please enter your company or brand name.';
}
if ($email === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false || preg_match('/[\r\n]/', $email)) {
    $fieldErrors['enq-email'] = 'Please provide a valid business email address.';
}
$digitsOnly = preg_replace('/[^0-9]/', '', $phone);
$digitsOnly = is_string($digitsOnly) ? $digitsOnly : '';
if (strlen($digitsOnly) < 7 || strlen($digitsOnly) > 16) {
    $fieldErrors['enq-phone'] = 'Please enter a valid phone number.';
}
if (str_len_utf8($country) < 2) {
    $fieldErrors['enq-country'] = 'Please enter your country.';
}
if (!in_array($productCategory, $allowedCategories, true)) {
    $fieldErrors['enq-category'] = 'Please select a valid product category.';
}
if ($orderQuantity === '') {
    $fieldErrors['enq-quantity'] = 'Please select an estimated order quantity.';
}
if (str_len_utf8($message) < 10) {
    $fieldErrors['enq-message'] = 'Please share at least 10 characters detailing your garment requirements.';
}

if (!empty($fieldErrors)) {
    respond(422, [
        'ok'           => false,
        'error'        => 'Please correct the highlighted fields and try again.',
        'field_errors' => $fieldErrors,
    ]);
}

// 7. Duplicate submission guard (3-minute window on email + message fingerprint)
$dedupHash = hash('sha256', strtolower($email) . '|' . $productCategory . '|' . $message);
$dedupFile = $storageDir . '/dup_' . $dedupHash . '.txt';
if (is_file($dedupFile) && ($now - (int) filemtime($dedupFile)) < 180) {
    respond(409, [
        'ok'    => false,
        'error' => 'A matching enquiry was already received moments ago. Please wait a few minutes before re-submitting.',
    ]);
}

// 8. Verify mail configuration (never invent recipient addresses)
$config = load_mail_config();
$mailTo = clean_single_line((string) ($config['MAIL_TO'] ?? ''), 160);
if ($mailTo === '' || filter_var($mailTo, FILTER_VALIDATE_EMAIL) === false) {
    respond(503, [
        'ok'    => false,
        'error' => 'Recipient mailbox (MAIL_TO) is not configured on this server yet. Please configure MAIL_TO and SMTP settings as documented in MAIL_SETUP.md.',
    ]);
}

$mailFrom = clean_single_line((string) ($config['MAIL_FROM'] ?? ''), 160);
if ($mailFrom === '' || filter_var($mailFrom, FILTER_VALIDATE_EMAIL) === false) {
    $mailFrom = $mailTo;
}

// 9. Build Deliverability-Optimized HTML & Plain-Text Email (Balanced MIME for Inbox Placement)
$istTime = (new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A \I\S\T');
$utcTime = (new DateTimeImmutable('now', new DateTimeZone('UTC')))->format('Y-m-d H:i:s \U\T\C');

$subject = sprintf('Manufacturing Enquiry from %s — %s', $company, $productCategory);
$subject = clean_single_line($subject, 160);

$rows = [
    'Submitted At'             => $istTime . ' (' . $utcTime . ')',
    'Full Name'                => $fullName,
    'Company / Brand Name'     => $company,
    'Business Email'           => $email,
    'Phone Number'             => $phone,
    'Country'                  => $country,
    'Product Category'         => $productCategory,
    'Estimated Order Quantity' => $orderQuantity,
];
if ($attachedStyles !== '') {
    $rows['Catalogue Style Refs'] = $attachedStyles;
}

$tableRowsHtml = '';
$plainLines    = ['Manufacturing Enquiry — Mamta Enterprises', str_repeat('-', 44), ''];
foreach ($rows as $label => $value) {
    $tableRowsHtml .= sprintf(
        '<tr><td style="padding:10px 14px;border-bottom:1px solid #e4e4df;font-weight:600;color:#202526;width:210px;background:#fafaf8;">%s</td><td style="padding:10px 14px;border-bottom:1px solid #e4e4df;color:#202526;">%s</td></tr>',
        escape_html($label),
        escape_html($value)
    );
    $plainLines[] = $label . ': ' . $value;
}

$plainLines[] = '';
$plainLines[] = 'Message / Requirements:';
$plainLines[] = $message;
$plainLines[] = '';
$plainLines[] = 'Reply directly to this email to respond to ' . $fullName . ' (' . $email . ').';
$plainBody    = implode("\r\n", $plainLines);

$htmlBody = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>' . escape_html($subject) . '</title></head>'
    . '<body style="margin:0;padding:24px;background:#fafaf8;font-family:Arial,Helvetica,sans-serif;color:#202526;">'
    . '<div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e4e4df;">'
    . '<div style="padding:20px 24px;background:#0e5a67;color:#ffffff;">'
    . '<div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;opacity:0.9;">Mamta Enterprises &middot; Sector 63, Noida</div>'
    . '<h1 style="margin:6px 0 0;font-size:20px;font-weight:600;">New Manufacturing Enquiry</h1>'
    . '</div>'
    . '<div style="padding:24px;">'
    . '<table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;">' . $tableRowsHtml . '</table>'
    . '<div style="margin-top:20px;padding:16px;background:#eaf3f5;border-left:3px solid #147f91;">'
    . '<div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#0e5a67;margin-bottom:8px;">Message / Requirements</div>'
    . '<div style="font-size:14px;line-height:1.65;color:#202526;">' . nl2br(escape_html($message)) . '</div>'
    . '</div>'
    . '<p style="margin-top:20px;font-size:12px;color:#6e7375;">Reply directly to this email to respond to <strong>' . escape_html($fullName) . '</strong> (' . escape_html($email) . ').</p>'
    . '</div></div></body></html>';

// Extract sending domain for Message-ID & Return-Path alignment (critical for SPF/DMARC inbox delivery)
$fromParts  = explode('@', $mailFrom);
$fromDomain = (count($fromParts) === 2 && $fromParts[1] !== '') ? $fromParts[1] : 'mamtaenterprisess.com';
$messageId  = '<enquiry-' . bin2hex(random_bytes(12)) . '@' . $fromDomain . '>';

// 10. Deliver Email (Bundled official PHPMailer SMTP preferred; SPF-aligned mail() fallback)
$delivered = false;
$deliveryError = '';

$bundledPhpMailer = __DIR__ . '/lib/phpmailer/PHPMailer.php';
$autoloadPath     = dirname(__DIR__) . '/vendor/autoload.php';

if (!empty($config['MAIL_HOST'])) {
    if (is_file($bundledPhpMailer)) {
        require_once __DIR__ . '/lib/phpmailer/Exception.php';
        require_once __DIR__ . '/lib/phpmailer/PHPMailer.php';
        require_once __DIR__ . '/lib/phpmailer/SMTP.php';
    } elseif (is_file($autoloadPath)) {
        require_once $autoloadPath;
    }

    if (class_exists(\PHPMailer\PHPMailer\PHPMailer::class)) {
        try {
            $mailer = new \PHPMailer\PHPMailer\PHPMailer(true);
            $mailer->isSMTP();
            $mailer->Host        = (string) $config['MAIL_HOST'];
            $mailer->Port        = (int) $config['MAIL_PORT'];
            $mailer->Timeout     = 15;
            $mailer->SMTPAuth    = !empty($config['MAIL_USERNAME']);
            $mailer->Username    = (string) $config['MAIL_USERNAME'];
            $mailer->Password    = (string) $config['MAIL_PASSWORD'];
            $mailer->SMTPAutoTLS = true;
            $enc                 = strtolower((string) $config['MAIL_ENCRYPTION']);
            if ($enc === 'ssl') {
                $mailer->SMTPSecure = \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
            } elseif ($enc === 'tls' || $enc === 'starttls') {
                $mailer->SMTPSecure = \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
            }
            $mailer->CharSet   = 'UTF-8';
            $mailer->Encoding  = 'quoted-printable';
            $mailer->XMailer   = ' '; // Avoid generic PHP mailer fingerprints
            $mailer->Hostname  = $fromDomain;
            $mailer->MessageID = $messageId;
            $mailer->Sender    = $mailFrom; // Align Return-Path / Envelope-From with SPF domain
            $mailer->setFrom($mailFrom, 'Mamta Enterprises Enquiries');
            $mailer->addAddress($mailTo, 'Mamta Enterprises');
            $mailer->addReplyTo($email, $fullName);
            $mailer->addCustomHeader('Auto-Submitted', 'no');
            $mailer->isHTML(true);
            $mailer->Subject = $subject;
            $mailer->Body    = $htmlBody;
            $mailer->AltBody = $plainBody;
            $mailer->send();
            $delivered = true;
        } catch (\Throwable $e) {
            $deliveryError = 'SMTP delivery failed. Please verify MAIL_HOST, MAIL_PORT, MAIL_USERNAME, and MAIL_PASSWORD.';
        }
    }
}

if (!$delivered && $deliveryError === '') {
    $boundary = 'ME_' . bin2hex(random_bytes(12));
    $headers  = [
        'MIME-Version: 1.0',
        'Date: ' . gmdate('r'),
        'Message-ID: ' . $messageId,
        'From: Mamta Enterprises Enquiries <' . $mailFrom . '>',
        'Return-Path: <' . $mailFrom . '>',
        'Reply-To: ' . $fullName . ' <' . $email . '>',
        'Auto-Submitted: no',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
    ];

    $multipartBody = "--{$boundary}\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: quoted-printable\r\n\r\n"
        . quoted_printable_encode($plainBody) . "\r\n\r\n"
        . "--{$boundary}\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: quoted-printable\r\n\r\n"
        . quoted_printable_encode($htmlBody) . "\r\n\r\n"
        . "--{$boundary}--\r\n";

    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    // Pass -f envelope sender for Return-Path / SPF alignment on Linux mailers
    $extraParams = filter_var($mailFrom, FILTER_VALIDATE_EMAIL) ? ('-f' . $mailFrom) : '';
    $delivered   = @mail($mailTo, $encodedSubject, $multipartBody, implode("\r\n", $headers), $extraParams);
    if (!$delivered) {
        $deliveryError = 'Server mail transport could not deliver the message. Configure authenticated SMTP credentials (see MAIL_SETUP.md).';
    }
}

if (!$delivered) {
    respond(500, [
        'ok'    => false,
        'error' => $deliveryError ?: 'Unable to send your enquiry at this time. Please try again shortly.',
    ]);
}

// Record rate-limit hit & duplicate fingerprint only after confirmed delivery acceptance
$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits), LOCK_EX);
@file_put_contents($dedupFile, (string) $now, LOCK_EX);

// Rotate CSRF token for next submission
$_SESSION['mamta_csrf_token'] = bin2hex(random_bytes(32));

respond(200, [
    'ok'        => true,
    'message'   => 'Thank you, ' . $fullName . '. Your manufacturing enquiry for ' . $company . ' has been received. Our Noida merchandising team will respond shortly.',
    'next_csrf' => $_SESSION['mamta_csrf_token'],
]);
