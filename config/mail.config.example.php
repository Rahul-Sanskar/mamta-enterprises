<?php
/**
 * Mamta Enterprises — Mail & SMTP Configuration Template
 *
 * For reliable INBOX placement (avoiding Spam):
 * 1. Copy this file to ONE of the following locations:
 *    - RECOMMENDED (outside public web root): ../mamta-mail-config.php
 *    - OR inside protected config folder:     config/mail.config.php
 * 2. Enter your SMTP host and mailbox password for info@mamtaenterprisess.com.
 *    (Hostinger Email: smtp.hostinger.com, Port 465 SSL or 587 TLS)
 * 3. NEVER commit mail.config.php or real passwords to Git.
 */

return [
    'MAIL_HOST'       => 'smtp.hostinger.com', // Update to your email provider's SMTP host
    'MAIL_PORT'       => 465,                  // 465 for 'ssl' or 587 for 'tls'
    'MAIL_USERNAME'   => 'info@mamtaenterprisess.com',
    'MAIL_PASSWORD'   => '',                   // Enter mailbox password / app password
    'MAIL_FROM'       => 'info@mamtaenterprisess.com',
    'MAIL_TO'         => 'info@mamtaenterprisess.com',
    'MAIL_ENCRYPTION' => 'ssl',                // 'ssl' (port 465) or 'tls' (port 587)
];
