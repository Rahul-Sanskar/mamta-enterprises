# Mamta Enterprises — PHP Enquiry Backend & SMTP Setup Guide

The enquiry form on `contact.html` submits directly via `POST` to `/api/submit-enquiry.php` with session-bound CSRF tokens issued by `/api/csrf-token.php`.

No recipient mailbox (`MAIL_TO`) or SMTP password is hardcoded in this repository. Complete the steps below before deploying to your PHP hosting server.

---

## 1. Install PHPMailer via Composer (Recommended for SMTP)

On your PHP 8.0+ server or local deployment environment:

```bash
composer install --no-dev --optimize-autoloader
```

This installs `phpmailer/phpmailer` into `/vendor/`, which `/api/submit-enquiry.php` automatically uses when `MAIL_HOST` is configured.

---

## 2. Configure Recipient Mailbox (`MAIL_TO`) & SMTP Credentials

Choose **one** of the following secure configuration methods:

### Option A — Config File Outside Public Web Root (Most Secure)
Copy `config/mail.config.example.php` to one directory **above** your public web root (`public_html` or `www`), named `mamta-mail-config.php`:

```php
<?php
return [
    'MAIL_HOST'       => 'smtp.yourdomain.com',
    'MAIL_PORT'       => 587,
    'MAIL_USERNAME'   => 'enquiries@yourdomain.com',
    'MAIL_PASSWORD'   => 'YOUR_SMTP_APP_PASSWORD',
    'MAIL_FROM'       => 'enquiries@yourdomain.com',
    'MAIL_TO'         => 'recipient@yourdomain.com',
    'MAIL_ENCRYPTION' => 'tls', // 'tls' (587) or 'ssl' (465)
];
```

### Option B — Server Environment Variables
Set the following environment variables in cPanel / Apache / Nginx / hosting dashboard (see `.env.example`):

- `MAIL_HOST`
- `MAIL_PORT`
- `MAIL_USERNAME`
- `MAIL_PASSWORD`
- `MAIL_FROM`
- `MAIL_TO` *(required)*
- `MAIL_ENCRYPTION` (`tls` or `ssl`)

### Option C — Protected Local Config File
Copy `config/mail.config.example.php` to `config/mail.config.php`. The included `.htaccess` blocks HTTP access to `/config/`, `/storage/`, `/vendor/`, and `.env` on Apache. If running Nginx, add equivalent `location ~ ^/(config|storage|vendor)/ { deny all; }` rules.

---

## 3. Built-In Security Protections

- **POST-only endpoint** (`405` on GET/PUT/DELETE)
- **CSRF protection** via `/api/csrf-token.php` + `hash_equals()` verification + token rotation on success
- **Honeypot anti-spam trap** (`website` hidden field)
- **IP-based rate limiting** (5 enquiries per 15 minutes per IP stored in `/storage/rate_limit/`)
- **Duplicate submission protection** (3-minute fingerprint window preventing accidental double-sends)
- **Strict server-side validation** & **email header-injection sanitization** (`\r`, `\n`, `\0` stripped)
- **Validated `Reply-To`** set to the customer's verified email address

---

## 4. Testing Before Going Live

1. Upload the project to a PHP 8.0+ host (or run locally with `php -S localhost:8080`).
2. Visit `/contact.html` and verify `/api/csrf-token.php` returns HTTP 200 `{ "ok": true, "token": "..." }`.
3. Submit an empty form to verify inline validation + HTTP `422` server validation.
4. Submit a complete test enquiry and verify the formatted HTML + plain-text email arrives in `MAIL_TO` with the customer's email set as `Reply-To`.
5. Update `sitemap.xml` and `<link rel="canonical">` URLs to your final production domain (e.g., `https://www.mamtaenterprises.com/...`).
