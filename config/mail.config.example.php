<?php
/**
 * Mamta Enterprises — Mail & SMTP Configuration Template
 *
 * SECURITY:
 * 1. Copy this file to ONE of the following locations before going live:
 *    - RECOMMENDED (outside public web root): ../mamta-mail-config.php
 *    - OR inside protected config folder:     config/mail.config.php
 * 2. Fill in your actual SMTP credentials and verified recipient mailbox (MAIL_TO).
 * 3. NEVER commit mail.config.php or real passwords to Git.
 */

return [
    'MAIL_HOST'       => 'smtp.example.com',
    'MAIL_PORT'       => 587,
    'MAIL_USERNAME'   => '',
    'MAIL_PASSWORD'   => '',
    'MAIL_FROM'       => '',
    'MAIL_TO'         => '', // REQUIRED: Verified Mamta Enterprises recipient mailbox
    'MAIL_ENCRYPTION' => 'tls', // 'tls' (port 587) or 'ssl' (port 465)
];
