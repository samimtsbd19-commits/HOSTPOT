# 🔒 SKYNITY Hotspot — Security Audit Checklist

## Priority: 🔴 Critical | 🟡 Important | 🟢 Recommended

---

## 1. Authentication & Session Security

| # | Check | Priority | Status |
|---|---|---|---|
| 1.1 | Passwords hashed with `password_hash()` (bcrypt) | 🔴 | ☐ |
| 1.2 | Login rate limiting (max 5 attempts per 15 min) | 🔴 | ☐ |
| 1.3 | Session regeneration after login (`session_regenerate_id(true)`) | 🔴 | ☐ |
| 1.4 | Session timeout (idle 30 min, absolute 8 hrs) | 🟡 | ☐ |
| 1.5 | Session cookies: `httponly`, `secure`, `samesite=strict` | 🔴 | ☐ |
| 1.6 | Logout destroys session completely | 🟡 | ☐ |
| 1.7 | No default admin credentials in codebase | 🔴 | ☐ |
| 1.8 | Account lockout after repeated failures | 🟡 | ☐ |

### Implementation Example:
```php
// Secure session configuration
ini_set('session.cookie_httponly', 1);
ini_set('session.cookie_secure', 1);
ini_set('session.use_strict_mode', 1);
ini_set('session.cookie_samesite', 'Strict');
session_start();

// After successful login
session_regenerate_id(true);

// Password hashing
$hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

// Password verification
if (password_verify($input, $storedHash)) {
    // Login success
}
```

---

## 2. SQL Injection Prevention

| # | Check | Priority | Status |
|---|---|---|---|
| 2.1 | ALL queries use PDO prepared statements | 🔴 | ☐ |
| 2.2 | No raw `$_GET`/`$_POST` in SQL queries | 🔴 | ☐ |
| 2.3 | Database user has minimal privileges | 🟡 | ☐ |
| 2.4 | No dynamic table/column names from user input | 🔴 | ☐ |

### ❌ Vulnerable Code:
```php
// NEVER DO THIS
$sql = "SELECT * FROM users WHERE id = " . $_GET['id'];
$sql = "SELECT * FROM users WHERE name = '" . $_POST['name'] . "'";
```

### ✅ Secure Code:
```php
// ALWAYS use prepared statements
$stmt = $pdo->prepare("SELECT * FROM users WHERE id = :id");
$stmt->execute(['id' => $_GET['id']]);

$stmt = $pdo->prepare("SELECT * FROM users WHERE name = :name AND status = :status");
$stmt->execute([
    'name' => $_POST['name'],
    'status' => 'active'
]);
```

---

## 3. Cross-Site Scripting (XSS) Prevention

| # | Check | Priority | Status |
|---|---|---|---|
| 3.1 | All output escaped with `htmlspecialchars()` | 🔴 | ☐ |
| 3.2 | Content-Security-Policy header set | 🟡 | ☐ |
| 3.3 | No `echo $_GET[...]` or `echo $_POST[...]` without escaping | 🔴 | ☐ |
| 3.4 | JavaScript data passed via `json_encode()` with safe flags | 🟡 | ☐ |

### Implementation:
```php
// Helper function
function e($string) {
    return htmlspecialchars($string, ENT_QUOTES, 'UTF-8');
}

// In views
<p>Welcome, <?= e($user['name']) ?></p>

// For JSON in JavaScript
<script>
const userData = <?= json_encode($data, JSON_HEX_TAG | JSON_HEX_AMP) ?>;
</script>
```

---

## 4. CSRF Protection

| # | Check | Priority | Status |
|---|---|---|---|
| 4.1 | CSRF token on ALL POST forms | 🔴 | ☐ |
| 4.2 | Token validated server-side before processing | 🔴 | ☐ |
| 4.3 | Token regenerated per session | 🟡 | ☐ |
| 4.4 | AJAX requests include CSRF token | 🟡 | ☐ |

### Implementation:
```php
// core/CSRF.php
class CSRF {
    public static function generate(): string {
        if (empty($_SESSION['csrf_token'])) {
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['csrf_token'];
    }

    public static function validate(string $token): bool {
        return isset($_SESSION['csrf_token']) 
            && hash_equals($_SESSION['csrf_token'], $token);
    }

    public static function field(): string {
        return '<input type="hidden" name="csrf_token" value="' . self::generate() . '">';
    }
}

// In forms
<form method="POST" action="/post/user-add.php">
    <?= CSRF::field() ?>
    <!-- form fields -->
</form>

// In POST handlers
if (!CSRF::validate($_POST['csrf_token'] ?? '')) {
    die('Invalid CSRF token');
}
```

---

## 5. Input Validation & Sanitization

| # | Check | Priority | Status |
|---|---|---|---|
| 5.1 | All user input validated (type, length, format) | 🔴 | ☐ |
| 5.2 | Whitelist validation for expected values | 🟡 | ☐ |
| 5.3 | File upload validation (type, size, name) | 🔴 | ☐ |
| 5.4 | No `eval()`, `exec()`, `system()` with user input | 🔴 | ☐ |
| 5.5 | Email validated with `filter_var()` | 🟡 | ☐ |
| 5.6 | Phone numbers validated (BD format) | 🟡 | ☐ |

### Implementation:
```php
// core/Validator.php
class Validator {
    public static function username(string $input): string|false {
        $clean = trim($input);
        if (preg_match('/^[a-zA-Z0-9_]{3,30}$/', $clean)) {
            return $clean;
        }
        return false;
    }

    public static function phone(string $input): string|false {
        $clean = preg_replace('/[^0-9+]/', '', $input);
        // Bangladesh format: +8801XXXXXXXXX or 01XXXXXXXXX
        if (preg_match('/^(\+?880)?01[3-9]\d{8}$/', $clean)) {
            return $clean;
        }
        return false;
    }

    public static function ip(string $input): string|false {
        return filter_var($input, FILTER_VALIDATE_IP) ?: false;
    }

    public static function positiveInt(mixed $input): int|false {
        $val = filter_var($input, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
        return $val !== false ? $val : false;
    }
}
```

---

## 6. MikroTik API Security

| # | Check | Priority | Status |
|---|---|---|---|
| 6.1 | Router credentials in `.env` only (not in code) | 🔴 | ☐ |
| 6.2 | API connection uses SSL (port 8729) if possible | 🟡 | ☐ |
| 6.3 | Dedicated API user with limited permissions | 🔴 | ☐ |
| 6.4 | API user restricted to management IP only | 🔴 | ☐ |
| 6.5 | Connection timeout configured | 🟡 | ☐ |
| 6.6 | API errors don't expose router details to users | 🟡 | ☐ |

### MikroTik Router Hardening:
```
# Create dedicated API user with limited access
/user group add name=api-limited policy=read,write,api,!ftp,!ssh,!telnet,!winbox,!web,!reboot,!policy,!sensitive
/user add name=skynity-api password=STRONG_PASSWORD group=api-limited
/user set [find name=skynity-api] address=YOUR_SERVER_IP/32

# Enable API-SSL
/ip service set api-ssl disabled=no certificate=your-cert
/ip service set api disabled=yes
```

---

## 7. File & Server Security

| # | Check | Priority | Status |
|---|---|---|---|
| 7.1 | `.env` blocked from web access | 🔴 | ☐ |
| 7.2 | `.git/` directory blocked from web | 🔴 | ☐ |
| 7.3 | `display_errors = Off` in production | 🔴 | ☐ |
| 7.4 | `expose_php = Off` in php.ini | 🟡 | ☐ |
| 7.5 | Directory listing disabled | 🔴 | ☐ |
| 7.6 | Proper file permissions (644 files, 755 dirs) | 🟡 | ☐ |
| 7.7 | HTTPS enforced | 🔴 | ☐ |
| 7.8 | Security headers set | 🟡 | ☐ |

### Security Headers (add to index.php or nginx):
```php
// PHP headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('X-XSS-Protection: 1; mode=block');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
header("Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com;");

// Nginx
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```

---

## 8. Error Handling & Logging

| # | Check | Priority | Status |
|---|---|---|---|
| 8.1 | Custom error handler (no PHP errors exposed) | 🔴 | ☐ |
| 8.2 | Errors logged to file, not displayed | 🔴 | ☐ |
| 8.3 | Log rotation configured | 🟢 | ☐ |
| 8.4 | Failed login attempts logged | 🟡 | ☐ |
| 8.5 | Sensitive data never in logs | 🔴 | ☐ |

### Implementation:
```php
// In production config
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/../storage/logs/php-error.log');
error_reporting(E_ALL);

// Custom error page
set_exception_handler(function($e) {
    error_log($e->getMessage() . ' in ' . $e->getFile() . ':' . $e->getLine());
    http_response_code(500);
    include __DIR__ . '/../view/error/500.php';
    exit;
});
```

---

## 9. Data Protection

| # | Check | Priority | Status |
|---|---|---|---|
| 9.1 | User passwords never stored in plain text | 🔴 | ☐ |
| 9.2 | Sensitive data encrypted at rest | 🟡 | ☐ |
| 9.3 | Database backups encrypted | 🟡 | ☐ |
| 9.4 | User data export/delete capability (privacy) | 🟢 | ☐ |
| 9.5 | Payment data not stored locally | 🔴 | ☐ |

---

## 10. Deployment Security

| # | Check | Priority | Status |
|---|---|---|---|
| 10.1 | No `.env` or credentials in Git history | 🔴 | ☐ |
| 10.2 | `composer install --no-dev` in production | 🟡 | ☐ |
| 10.3 | SSH key-based authentication for server | 🟡 | ☐ |
| 10.4 | Firewall configured (only 80, 443, SSH) | 🟡 | ☐ |
| 10.5 | Regular security updates scheduled | 🟢 | ☐ |
| 10.6 | Automated backups configured | 🟡 | ☐ |

---

## Quick Fix Priority Order

1. **🔴 Move all credentials to `.env`** — Immediate
2. **🔴 Add prepared statements everywhere** — Immediate
3. **🔴 Add CSRF protection to all forms** — Immediate
4. **🔴 Escape all output (`htmlspecialchars`)** — Immediate
5. **🔴 Secure session configuration** — Immediate
6. **🔴 Block `.env` and `.git` from web** — Immediate
7. **🟡 Add input validation layer** — This week
8. **🟡 Set security headers** — This week
9. **🟡 Configure error logging** — This week
10. **🟢 Add rate limiting & monitoring** — Next sprint

---

> **Last Audited:** _Date: ___________  |  **Auditor:** ___________
> 
> **Next Review:** Every 3 months or after major changes
