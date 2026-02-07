# 🛰️ SKYNITY Hotspot Management System

<p align="center">
  <img src="assets/img/logo.png" alt="SKYNITY Logo" width="200">
</p>

<p align="center">
  <strong>Professional WiFi Hotspot Management for MikroTik + Starlink</strong><br>
  Remote user management, billing, voucher generation & real-time monitoring
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PHP-8.1+-777BB4?logo=php&logoColor=white" alt="PHP">
  <img src="https://img.shields.io/badge/MikroTik-RouterOS-293239?logo=mikrotik&logoColor=white" alt="MikroTik">
  <img src="https://img.shields.io/badge/Starlink-Connected-000000?logo=spacex&logoColor=white" alt="Starlink">
  <img src="https://img.shields.io/badge/License-Proprietary-red" alt="License">
</p>

---

## 📋 Table of Contents

- [Features](#-features)
- [System Requirements](#-system-requirements)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Voucher System](#-voucher-system)
- [Security](#-security)
- [Deployment](#-deployment)
- [Screenshots](#-screenshots)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)

---

## ✨ Features

### Core Features
- **🔐 User Authentication** — Secure admin login with session management
- **👥 User Management** — Add, edit, disable, delete hotspot users remotely
- **📊 Dashboard Analytics** — Real-time active users, bandwidth, revenue stats
- **🎫 Voucher System** — Generate, print & manage prepaid vouchers with QR codes
- **⏰ Auto-Expiry** — Automatic user disconnection when plans expire
- **📱 Responsive UI** — Works on desktop, tablet & mobile

### MikroTik Integration
- **🌐 Router API** — Direct MikroTik RouterOS API communication
- **📡 Multi-Router** — Manage multiple MikroTik routers from single panel
- **📈 Bandwidth Monitoring** — Real-time upload/download tracking per user
- **🔄 Hotspot Profiles** — Create & assign bandwidth profiles

### Business Features
- **💳 Payment Integration** — bKash/Nagad mobile payment support
- **📨 SMS Notifications** — Auto-notify users on registration/expiry
- **🧾 Invoice Generation** — Auto-generate invoices for payments
- **📋 Reports** — Daily, weekly, monthly revenue & usage reports

---

## 💻 System Requirements

| Requirement | Minimum | Recommended |
|---|---|---|
| PHP | 8.1+ | 8.2+ |
| MySQL/MariaDB | 5.7+ | 8.0+ |
| Web Server | Apache 2.4 / Nginx | Nginx |
| MikroTik RouterOS | v6.x | v7.x |
| RAM | 512MB | 1GB+ |
| PHP Extensions | curl, json, mbstring, pdo_mysql, openssl | + gd, zip |

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/samimtsbd19-commits/SKYNITY_HOTSPOT.git
cd SKYNITY_HOTSPOT
```

### 2. Install Dependencies

```bash
composer install
```

### 3. Environment Setup

```bash
cp .env.example .env
nano .env  # Edit with your credentials
```

### 4. Database Setup

```bash
mysql -u root -p < database/schema.sql
```

### 5. Set Permissions

```bash
chmod -R 775 storage/
chmod -R 775 assets/uploads/
chown -R www-data:www-data .
```

### 6. Configure Web Server

**Nginx:**
```nginx
server {
    listen 80;
    server_name hotspot.skynity.com;
    root /var/www/SKYNITY_HOTSPOT;
    index index.php;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(env|git) {
        deny all;
    }
}
```

**Apache (.htaccess):**
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ index.php?url=$1 [QSA,L]

# Block access to sensitive files
<FilesMatch "^\.env">
    Order allow,deny
    Deny from all
</FilesMatch>
```

### 7. MikroTik Router Setup

```
/ip hotspot
set [ find default=yes ] login-by=http-chap,http-pap
/ip hotspot walled-garden
add dst-host=hotspot.skynity.com
```

---

## ⚙️ Configuration

Edit `.env` file with your settings:

```env
# MikroTik Router
MIKROTIK_HOST=192.168.88.1
MIKROTIK_USERNAME=admin
MIKROTIK_PASSWORD=your-secure-password

# Database
DB_HOST=localhost
DB_DATABASE=skynity_hotspot
DB_USERNAME=root
DB_PASSWORD=your-db-password
```

See `.env.example` for all available options.

---

## 📁 Project Structure

```
SKYNITY_HOTSPOT/
├── .github/
│   └── workflows/          # CI/CD GitHub Actions
├── assets/
│   ├── css/                # Stylesheets
│   ├── js/                 # JavaScript files
│   ├── img/                # Images & logos
│   └── uploads/            # User uploads
├── config/
│   ├── app.php             # App configuration
│   ├── database.php        # DB connection
│   ├── mikrotik.php        # Router settings
│   └── env.php             # Environment loader
├── core/
│   ├── Auth.php            # Authentication
│   ├── Database.php        # PDO wrapper
│   ├── MikroTik.php        # RouterOS API client
│   ├── Router.php          # URL routing
│   ├── Session.php         # Session management
│   ├── Validator.php       # Input validation
│   ├── CSRF.php            # CSRF protection
│   └── Logger.php          # Logging system
├── get/                    # GET request handlers
├── post/                   # POST request handlers
├── template/               # Shared HTML templates
├── view/                   # Page views
├── storage/
│   ├── logs/               # Application logs
│   ├── cache/              # Cache files
│   └── sessions/           # Session files
├── database/
│   └── schema.sql          # Database schema
├── .env.example            # Environment template
├── .gitignore              # Git ignore rules
├── .htaccess               # Apache config
├── composer.json            # PHP dependencies
├── index.php               # Entry point
├── robots.txt              # Search engine rules
└── README.md               # This file
```

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| POST | `/post/login.php` | Admin login |
| GET | `/get/logout.php` | Admin logout |

### User Management
| Method | Endpoint | Description |
|---|---|---|
| GET | `/get/users.php` | List all hotspot users |
| POST | `/post/user-add.php` | Create new user |
| POST | `/post/user-edit.php` | Update user |
| POST | `/post/user-delete.php` | Delete user |
| GET | `/get/user-active.php` | List active sessions |

### Voucher System
| Method | Endpoint | Description |
|---|---|---|
| GET | `/get/vouchers.php` | List all vouchers |
| POST | `/post/voucher-generate.php` | Generate batch vouchers |
| GET | `/get/voucher-print.php` | Print voucher cards |
| POST | `/post/voucher-activate.php` | Activate voucher |

### Dashboard
| Method | Endpoint | Description |
|---|---|---|
| GET | `/get/dashboard.php` | Dashboard stats |
| GET | `/get/bandwidth.php` | Bandwidth analytics |
| GET | `/get/revenue.php` | Revenue reports |

---

## 🎫 Voucher System

Generate prepaid vouchers with customizable plans:

```
Plan Examples:
├── 1 Hour   — ৳10  — 5Mbps
├── 3 Hours  — ৳25  — 5Mbps
├── Daily    — ৳50  — 10Mbps
├── Weekly   — ৳200 — 10Mbps
└── Monthly  — ৳500 — 20Mbps
```

Each voucher includes:
- Unique code (e.g., `SKY-A8X3-K9M2`)
- QR code for quick login
- Expiry date & bandwidth limit
- Printable card format (4 per A4 page)

---

## 🔒 Security

- ✅ PDO Prepared Statements (SQL Injection prevention)
- ✅ CSRF Token on all forms
- ✅ Password hashing (bcrypt)
- ✅ Session security (httponly, secure flags)
- ✅ Input validation & sanitization
- ✅ Rate limiting on login
- ✅ `.env` for credentials (never in Git)
- ✅ Error logging (no details exposed to users)
- ✅ HTTPS enforced in production

---

## 🚢 Deployment

### VPS (Hostinger/DigitalOcean)

```bash
# SSH into server
ssh root@your-server-ip

# Install requirements
apt update && apt install nginx php8.2-fpm php8.2-mysql php8.2-curl mysql-server -y

# Clone & setup
cd /var/www
git clone https://github.com/samimtsbd19-commits/SKYNITY_HOTSPOT.git
cd SKYNITY_HOTSPOT
composer install --no-dev --optimize-autoloader
cp .env.example .env && nano .env

# Set permissions
chown -R www-data:www-data .
chmod -R 775 storage/
```

### Docker

```bash
docker-compose up -d
```

---

## 📸 Screenshots

> _Screenshots coming soon_

---

## 🔧 Troubleshooting

| Problem | Solution |
|---|---|
| Cannot connect to MikroTik | Check IP, port 8728 is open, API service enabled |
| Login not working | Verify DB connection in `.env`, check `storage/logs/` |
| Voucher not activating | Ensure MikroTik hotspot profiles match config |
| Slow dashboard | Enable caching, optimize DB queries |

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -m 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Open Pull Request

---

## 📄 License

Proprietary — © 2025 SKYNITY. All rights reserved.

---

<p align="center">
  Built with ❤️ by <strong>SKYNITY</strong> — Powering WiFi Connectivity
</p>
