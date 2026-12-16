# Mamta Enterprises — PHP Enquiry Email & Inbox Deliverability Guide

Enquiry submissions from `contact.html` are sent to **`info@mamtaenterprisess.com`** via `/api/submit-enquiry.php` using bundled official **PHPMailer v6.9.3** (`/api/lib/phpmailer/`).

---

## 1. Enable Authenticated SMTP (Essential to Avoid Spam)

By default, unauthenticated PHP `mail()` frequently triggers spam filters. Always authenticate using SMTP credentials for **`info@mamtaenterprisess.com`** via **either** method below:

### Option A — Hosting Environment Variables (Recommended)
Add these variables in your hosting panel (Hostinger / cPanel / Cloud):

```env
MAIL_HOST=smtp.hostinger.com
MAIL_PORT=465
MAIL_USERNAME=info@mamtaenterprisess.com
MAIL_PASSWORD=YOUR_MAILBOX_PASSWORD
MAIL_FROM=info@mamtaenterprisess.com
MAIL_TO=info@mamtaenterprisess.com
MAIL_ENCRYPTION=ssl
```
*(If you use Google Workspace, Zoho Mail, or Microsoft 365 instead of Hostinger Mail, replace `MAIL_HOST`, `MAIL_PORT`, and `MAIL_ENCRYPTION` accordingly.)*

### Option B — Protected Config File Outside Public Web Root
Copy `config/mail.config.example.php` to `../mamta-mail-config.php` (one level above `public_html`) or `config/mail.config.php` (blocked by `.htaccess`) and enter your `MAIL_PASSWORD`.

---

## 2. Anti-Spam & Inbox Placement Safeguards Already Built Into PHP

`/api/submit-enquiry.php` implements every header-level deliverability best practice:
- **Strict Domain Alignment (`From` & `Return-Path`)**: Always sends *from* `info@mamtaenterprisess.com` (`$mailer->Sender` + `-f` envelope parameter) so SPF & DMARC alignment pass. The buyer's email is placed strictly in `Reply-To` (never spoofed in `From`).
- **Custom Domain `Message-ID` & Clean `Date` Header**: Generates `<enquiry-...@mamtaenterprisess.com>` and suppresses generic PHP mailer fingerprints (`X-Mailer`).
- **Balanced `multipart/alternative` MIME**: Sends clean `quoted-printable` plain-text alongside semantic HTML with zero spam-trigger keywords or external image trackers.

---

## 3. Required DNS Records for `mamtaenterprisess.com` (Guarantees Primary Inbox)

Verify these 3 TXT records exist in your DNS zone for **`mamtaenterprisess.com`**:

1. **SPF Record** (`TXT` on `@`):
   - Example for Hostinger Mail: `v=spf1 include:_spf.mail.hostinger.com ~all`
   - *(Use your email provider's exact SPF include if not on Hostinger.)*
2. **DKIM Record**: Enable DKIM signing inside your email control panel (Hostinger / cPanel / Zoho / Google) and ensure the DKIM CNAME/TXT keys are published in DNS.
3. **DMARC Record** (`TXT` on `_dmarc`):
   - `v=DMARC1; p=quarantine; rua=mailto:info@mamtaenterprisess.com; adkim=r; aspf=r;`

Once SMTP credentials + SPF/DKIM/DMARC are active, submit a test enquiry on `/contact.html` and verify it lands directly in the primary inbox of `info@mamtaenterprisess.com` with `SPF: PASS`, `DKIM: PASS`, and `DMARC: PASS` in the message headers.
