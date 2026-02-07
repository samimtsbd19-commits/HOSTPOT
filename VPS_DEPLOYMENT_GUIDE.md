# 🛰️ SKYNITY Complete VPS Deployment Guide

## Starlink → MikroTik → WireGuard → VPS (Dokploy) Full Setup

---

## 📋 Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [VPS Initial Setup (Hostinger)](#2-vps-initial-setup)
3. [WireGuard Installation & Configuration (VPS Side)](#3-wireguard-on-vps)
4. [WireGuard on MikroTik Router](#4-wireguard-on-mikrotik)
5. [Firewall & Security Setup](#5-firewall--security)
6. [Dokploy Project Setup](#6-dokploy-project-setup)
7. [SKYNITY Hotspot Deployment](#7-deploy-skynity-hotspot)
8. [Domain & SSL Setup](#8-domain--ssl)
9. [Database Setup (MySQL)](#9-database-setup)
10. [Monitoring & Maintenance](#10-monitoring--maintenance)
11. [Troubleshooting](#11-troubleshooting)

---

## 1. Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                   INTERNET                          │
│                                                     │
│   ┌──────────┐         ┌──────────────────────┐     │
│   │ Starlink │         │  Hostinger VPS        │     │
│   │ Dish     │         │  46.202.166.89        │     │
│   └────┬─────┘         │                      │     │
│        │               │  ┌─────────────────┐ │     │
│   ┌────┴─────┐  WG VPN │  │ Dokploy         │ │     │
│   │ MikroTik ├─────────┤  │ ├─ SKYNITY App  │ │     │
│   │ Router   │ Tunnel  │  │ ├─ MySQL DB     │ │     │
│   │ 192.168  │         │  │ ├─ Nginx Proxy  │ │     │
│   │ .88.1    │         │  │ └─ WireGuard    │ │     │
│   └────┬─────┘         │  └─────────────────┘ │     │
│        │               └──────────────────────┘     │
│   ┌────┴─────┐                                      │
│   │ Hotspot  │                                      │
│   │ Users    │                                      │
│   └──────────┘                                      │
└─────────────────────────────────────────────────────┘

WireGuard Tunnel:
  VPS Side:    10.10.10.1/24
  MikroTik:    10.10.10.2/24
  Port:        51820/UDP
```

---

## 2. VPS Initial Setup

### 2.1 SSH into VPS

```bash
ssh root@46.202.166.89
```

### 2.2 System Update

```bash
apt update && apt upgrade -y
```

### 2.3 Install Essential Packages

```bash
apt install -y \
  curl wget git unzip nano htop \
  ufw fail2ban \
  software-properties-common \
  ca-certificates gnupg lsb-release
```

### 2.4 Set Timezone

```bash
timedatectl set-timezone Asia/Dhaka
```

### 2.5 Create a Non-Root User (Recommended)

```bash
adduser shamim
usermod -aG sudo shamim
```

### 2.6 Setup SSH Key Authentication

```bash
# On your LOCAL machine:
ssh-keygen -t ed25519 -C "shamim@skynity"

# Copy public key to VPS:
ssh-copy-id -i ~/.ssh/id_ed25519.pub root@46.202.166.89

# On VPS - disable password login:
nano /etc/ssh/sshd_config
# Set: PasswordAuthentication no
# Set: PermitRootLogin prohibit-password

systemctl restart sshd
```

### 2.7 Swap Memory (if VPS has limited RAM)

```bash
# Check current swap
free -h

# Create 2GB swap
fallocate -l 2G /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile

# Make permanent
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

---

## 3. WireGuard on VPS

### 3.1 Install WireGuard

```bash
apt install -y wireguard wireguard-tools
```

### 3.2 Generate VPS Keys

```bash
cd /etc/wireguard

# Generate private & public key
wg genkey | tee server_private.key | wg pubkey > server_public.key

# Set permissions
chmod 600 server_private.key

# View keys (save these!)
echo "=== VPS Private Key ==="
cat server_private.key
echo ""
echo "=== VPS Public Key ==="
cat server_public.key
```

### 3.3 Generate MikroTik Peer Keys (on VPS)

```bash
wg genkey | tee mikrotik_private.key | wg pubkey > mikrotik_public.key

echo "=== MikroTik Private Key ==="
cat mikrotik_private.key
echo ""
echo "=== MikroTik Public Key ==="
cat mikrotik_public.key
```

> ⚠️ **IMPORTANT:** Save ALL 4 keys somewhere safe! You'll need them for both VPS and MikroTik configuration.

### 3.4 Create WireGuard Config

```bash
nano /etc/wireguard/wg0.conf
```

Paste this (replace keys with your generated ones):

```ini
[Interface]
# VPS WireGuard Interface
Address = 10.10.10.1/24
ListenPort = 51820
PrivateKey = <VPS_PRIVATE_KEY_HERE>

# Enable IP forwarding and NAT
PostUp = iptables -A FORWARD -i wg0 -j ACCEPT
PostUp = iptables -A FORWARD -o wg0 -j ACCEPT
PostUp = iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT
PostDown = iptables -D FORWARD -o wg0 -j ACCEPT
PostDown = iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE

# MikroTik Router Peer
[Peer]
PublicKey = <MIKROTIK_PUBLIC_KEY_HERE>
AllowedIPs = 10.10.10.2/32, 192.168.88.0/24
# PersistentKeepalive not needed on server side
```

> **Note:** `AllowedIPs` includes `192.168.88.0/24` so VPS can access MikroTik's local network (hotspot users).

### 3.5 Enable IP Forwarding

```bash
echo "net.ipv4.ip_forward = 1" >> /etc/sysctl.conf
sysctl -p
```

### 3.6 Start WireGuard

```bash
# Start
wg-quick up wg0

# Enable on boot
systemctl enable wg-quick@wg0

# Check status
wg show
```

Expected output:
```
interface: wg0
  public key: <your-vps-public-key>
  private key: (hidden)
  listening port: 51820

peer: <mikrotik-public-key>
  allowed ips: 10.10.10.2/32, 192.168.88.0/24
```

---

## 4. WireGuard on MikroTik

### 4.1 Via MikroTik Terminal (WinBox or SSH)

```
# ===== STEP 1: Create WireGuard Interface =====
/interface wireguard
add listen-port=51820 mtu=1420 name=wireguard1 private-key="<MIKROTIK_PRIVATE_KEY_HERE>"

# ===== STEP 2: Add VPS as Peer =====
/interface wireguard peers
add allowed-address=10.10.10.0/24,0.0.0.0/0 \
    endpoint-address=46.202.166.89 \
    endpoint-port=51820 \
    interface=wireguard1 \
    persistent-keepalive=25 \
    public-key="<VPS_PUBLIC_KEY_HERE>"

# ===== STEP 3: Assign IP to WireGuard Interface =====
/ip address
add address=10.10.10.2/24 interface=wireguard1

# ===== STEP 4: Add Firewall Rules =====
# Allow WireGuard traffic
/ip firewall filter
add chain=input action=accept protocol=udp dst-port=51820 comment="Allow WireGuard"
add chain=forward action=accept in-interface=wireguard1 comment="WG Forward In"
add chain=forward action=accept out-interface=wireguard1 comment="WG Forward Out"

# ===== STEP 5: NAT for VPN traffic (if needed) =====
/ip firewall nat
add chain=srcnat out-interface=wireguard1 action=masquerade comment="WG NAT"

# ===== STEP 6: Route VPS subnet through WireGuard =====
/ip route
add dst-address=10.10.10.0/24 gateway=wireguard1

# ===== STEP 7: Allow VPS to access MikroTik API =====
/ip firewall filter
add chain=input action=accept src-address=10.10.10.1 protocol=tcp dst-port=8728 comment="VPS API Access"
add chain=input action=accept src-address=10.10.10.1 protocol=tcp dst-port=8729 comment="VPS API-SSL Access"
```

### 4.2 Verify Connection

On MikroTik terminal:
```
# Ping VPS through tunnel
/ping 10.10.10.1 count=5

# Check WireGuard status
/interface wireguard peers print
```

On VPS:
```bash
# Ping MikroTik through tunnel
ping 10.10.10.2 -c 5

# Check WireGuard
wg show
```

You should see a successful handshake with `latest handshake` timestamp.

### 4.3 MikroTik Hotspot API Access Setup

```
# Create dedicated API user for SKYNITY
/user group add name=skynity-api policy=read,write,api,!ftp,!ssh,!telnet,!winbox,!web,!reboot,!policy,!sensitive

/user add name=skynity-api password=YOUR_STRONG_PASSWORD_HERE group=skynity-api

# Restrict API access to VPS IP only
/user set [find name=skynity-api] address=10.10.10.1/32

# Enable API service (restrict to WireGuard)
/ip service
set api address=10.10.10.0/24 disabled=no
set api-ssl address=10.10.10.0/24 disabled=no
```

---

## 5. Firewall & Security

### 5.1 UFW Firewall on VPS

```bash
# Reset UFW
ufw --force reset

# Default policies
ufw default deny incoming
ufw default allow outgoing

# Allow SSH (IMPORTANT: do this first!)
ufw allow 22/tcp comment "SSH"

# Allow WireGuard
ufw allow 51820/udp comment "WireGuard"

# Allow HTTP/HTTPS (for Dokploy & web apps)
ufw allow 80/tcp comment "HTTP"
ufw allow 443/tcp comment "HTTPS"

# Allow Dokploy Dashboard (restrict to your IP if possible)
ufw allow 3000/tcp comment "Dokploy Dashboard"

# Enable UFW
ufw enable
ufw status verbose
```

### 5.2 Fail2Ban Setup

```bash
nano /etc/fail2ban/jail.local
```

```ini
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 5
ignoreip = 127.0.0.1/8 10.10.10.0/24

[sshd]
enabled = true
port = ssh
filter = sshd
logpath = /var/log/auth.log
maxretry = 3
bantime = 86400
```

```bash
systemctl enable fail2ban
systemctl restart fail2ban
fail2ban-client status sshd
```

### 5.3 Secure Dokploy Dashboard

```bash
# Option 1: Restrict to specific IPs
ufw delete allow 3000/tcp
ufw allow from YOUR_HOME_IP to any port 3000 proto tcp comment "Dokploy from home"
ufw allow from 10.10.10.0/24 to any port 3000 proto tcp comment "Dokploy from WG"
```

---

## 6. Dokploy Project Setup

### 6.1 Access Dokploy

Open: `http://46.202.166.89:3000/dashboard/projects`

### 6.2 Create New Project

1. Click **"+ Create Project"**
2. Project Name: `SKYNITY_HOTSPOT`
3. Description: `WiFi Hotspot Management System`

### 6.3 Add Application in Dokploy

Inside the project, click **"+ Create Service"** → **Application**

**Configuration:**

| Setting | Value |
|---|---|
| Name | `skynity-app` |
| Source | GitHub |
| Repository | `samimtsbd19-commits/SKYNITY_HOTSPOT` |
| Branch | `master` |
| Build Type | Nixpacks or Dockerfile |

### 6.4 Create Dockerfile (add to your repo)

```dockerfile
FROM php:8.2-apache

# Install PHP extensions
RUN apt-get update && apt-get install -y \
    libpng-dev libjpeg-dev libfreetype6-dev \
    libzip-dev libicu-dev libonig-dev \
    zip unzip git curl \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install gd pdo pdo_mysql zip intl mbstring opcache curl \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Apache config
RUN a2enmod rewrite headers
RUN echo '<Directory /var/www/html>\n\
    AllowOverride All\n\
    Require all granted\n\
</Directory>' > /etc/apache2/conf-available/skynity.conf \
    && a2enconf skynity

# Copy application
COPY . /var/www/html/
WORKDIR /var/www/html

# Install dependencies
RUN composer install --no-dev --optimize-autoloader 2>/dev/null || true

# Set permissions
RUN chown -R www-data:www-data /var/www/html \
    && chmod -R 775 /var/www/html/storage 2>/dev/null || true

# PHP production config
RUN echo "display_errors=Off\n\
log_errors=On\n\
error_log=/var/log/php_errors.log\n\
expose_php=Off\n\
upload_max_filesize=10M\n\
post_max_size=12M\n\
memory_limit=256M\n\
max_execution_time=60" > /usr/local/etc/php/conf.d/production.ini

EXPOSE 80

CMD ["apache2-foreground"]
```

### 6.5 Create docker-compose.yml (for Dokploy)

```yaml
version: '3.8'

services:
  skynity-app:
    build: .
    container_name: skynity-app
    restart: unless-stopped
    ports:
      - "8080:80"
    environment:
      - APP_ENV=production
      - APP_DEBUG=false
      - DB_HOST=skynity-db
      - DB_PORT=3306
      - DB_DATABASE=skynity_hotspot
      - DB_USERNAME=skynity
      - DB_PASSWORD=${DB_PASSWORD}
      - MIKROTIK_HOST=10.10.10.2
      - MIKROTIK_PORT=8728
      - MIKROTIK_USERNAME=skynity-api
      - MIKROTIK_PASSWORD=${MIKROTIK_PASSWORD}
    volumes:
      - app-storage:/var/www/html/storage
    depends_on:
      - skynity-db
    networks:
      - skynity-net
      - dokploy-network

  skynity-db:
    image: mysql:8.0
    container_name: skynity-db
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: ${DB_ROOT_PASSWORD}
      MYSQL_DATABASE: skynity_hotspot
      MYSQL_USER: skynity
      MYSQL_PASSWORD: ${DB_PASSWORD}
    volumes:
      - db-data:/var/lib/mysql
      - ./database/schema.sql:/docker-entrypoint-initdb.d/init.sql
    ports:
      - "3306:3306"
    networks:
      - skynity-net

volumes:
  app-storage:
  db-data:

networks:
  skynity-net:
    driver: bridge
  dokploy-network:
    external: true
```

### 6.6 Environment Variables in Dokploy

Go to your app in Dokploy → **Environment** tab → Add:

```
APP_ENV=production
APP_DEBUG=false
APP_URL=https://hotspot.skynity.com
APP_SECRET_KEY=generate-a-random-64-char-string

DB_HOST=skynity-db
DB_PORT=3306
DB_DATABASE=skynity_hotspot
DB_USERNAME=skynity
DB_PASSWORD=your-strong-db-password

MIKROTIK_HOST=10.10.10.2
MIKROTIK_PORT=8728
MIKROTIK_USERNAME=skynity-api
MIKROTIK_PASSWORD=your-mikrotik-api-password

VOUCHER_PREFIX=SKY
VOUCHER_LENGTH=8
```

---

## 7. Deploy SKYNITY Hotspot

### 7.1 Push Updated Code to GitHub

```bash
cd SKYNITY_HOTSPOT

# Add new files
cp Dockerfile .
cp docker-compose.yml .
cp .gitignore .
cp .env.example .

git add .
git commit -m "Add Docker deployment, security configs & new features"
git push origin master
```

### 7.2 Deploy in Dokploy

1. Go to Dokploy Dashboard → `SKYNITY_HOTSPOT` project
2. Click **Deploy**
3. Wait for build to complete
4. Check logs for any errors

### 7.3 Verify Deployment

```bash
# Check containers
docker ps | grep skynity

# Check app logs
docker logs skynity-app

# Test app is running
curl http://localhost:8080

# Test MikroTik connection through WireGuard
docker exec skynity-app ping -c 3 10.10.10.2
```

---

## 8. Domain & SSL

### 8.1 DNS Setup

Add these DNS records at your domain registrar:

| Type | Name | Value |
|---|---|---|
| A | hotspot.skynity.com | 46.202.166.89 |
| A | api.skynity.com | 46.202.166.89 |
| A | panel.skynity.com | 46.202.166.89 |

### 8.2 SSL with Dokploy (Automatic)

In Dokploy:
1. Go to app → **Domains** tab
2. Add domain: `hotspot.skynity.com`
3. Enable **HTTPS** → Dokploy uses Traefik for auto SSL (Let's Encrypt)

### 8.3 Manual SSL (Alternative)

```bash
# Install Certbot
apt install -y certbot

# Get certificate
certbot certonly --standalone -d hotspot.skynity.com -d panel.skynity.com

# Auto-renewal
certbot renew --dry-run
```

---

## 9. Database Setup

### 9.1 Database Schema

Create `database/schema.sql` in your project:

```sql
-- SKYNITY Hotspot Database Schema

CREATE DATABASE IF NOT EXISTS skynity_hotspot
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE skynity_hotspot;

-- Admin Users
CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('superadmin', 'admin', 'operator') DEFAULT 'operator',
    last_login DATETIME,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Hotspot Users
CREATE TABLE hotspot_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(100) NOT NULL,
    name VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    mac_address VARCHAR(17),
    ip_address VARCHAR(15),
    profile VARCHAR(50) NOT NULL,
    status ENUM('active', 'disabled', 'expired') DEFAULT 'active',
    total_upload BIGINT DEFAULT 0,
    total_download BIGINT DEFAULT 0,
    expires_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_username (username),
    INDEX idx_expires (expires_at)
) ENGINE=InnoDB;

-- Bandwidth Profiles
CREATE TABLE profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    speed_limit_up VARCHAR(20) NOT NULL COMMENT 'e.g., 5M',
    speed_limit_down VARCHAR(20) NOT NULL COMMENT 'e.g., 10M',
    shared_users INT DEFAULT 1,
    session_timeout VARCHAR(20) COMMENT 'e.g., 1h, 24h, 7d',
    idle_timeout VARCHAR(20) DEFAULT '15m',
    data_limit BIGINT DEFAULT 0 COMMENT 'bytes, 0 = unlimited',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Vouchers
CREATE TABLE vouchers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    profile_id INT NOT NULL,
    price DECIMAL(10,2) NOT NULL DEFAULT 0,
    duration_hours INT NOT NULL COMMENT 'Validity in hours',
    status ENUM('unused', 'active', 'used', 'expired') DEFAULT 'unused',
    activated_by INT NULL COMMENT 'hotspot_users.id',
    activated_at DATETIME,
    expires_at DATETIME,
    batch_id VARCHAR(36) COMMENT 'Group ID for batch generation',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (profile_id) REFERENCES profiles(id),
    FOREIGN KEY (activated_by) REFERENCES hotspot_users(id) ON DELETE SET NULL,
    INDEX idx_code (code),
    INDEX idx_status (status),
    INDEX idx_batch (batch_id)
) ENGINE=InnoDB;

-- Payments
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    voucher_id INT,
    amount DECIMAL(10,2) NOT NULL,
    method ENUM('cash', 'bkash', 'nagad', 'voucher', 'free') NOT NULL,
    transaction_id VARCHAR(100),
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES hotspot_users(id) ON DELETE SET NULL,
    FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE SET NULL,
    INDEX idx_status (status),
    INDEX idx_method (method)
) ENGINE=InnoDB;

-- Session Logs
CREATE TABLE session_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    mac_address VARCHAR(17),
    ip_address VARCHAR(15),
    login_time DATETIME NOT NULL,
    logout_time DATETIME,
    upload_bytes BIGINT DEFAULT 0,
    download_bytes BIGINT DEFAULT 0,
    session_duration INT DEFAULT 0 COMMENT 'seconds',
    terminate_cause VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES hotspot_users(id) ON DELETE CASCADE,
    INDEX idx_user_time (user_id, login_time),
    INDEX idx_login_time (login_time)
) ENGINE=InnoDB;

-- Router Config
CREATE TABLE routers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    host VARCHAR(50) NOT NULL,
    port INT DEFAULT 8728,
    username VARCHAR(50) NOT NULL,
    password_encrypted VARCHAR(255) NOT NULL,
    use_ssl BOOLEAN DEFAULT FALSE,
    is_primary BOOLEAN DEFAULT FALSE,
    status ENUM('online', 'offline', 'error') DEFAULT 'offline',
    last_check DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- System Logs
CREATE TABLE system_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    level ENUM('debug', 'info', 'warning', 'error', 'critical') NOT NULL,
    category VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    context JSON,
    ip_address VARCHAR(45),
    user_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_level (level),
    INDEX idx_category (category),
    INDEX idx_created (created_at)
) ENGINE=InnoDB;

-- Settings
CREATE TABLE settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT,
    category VARCHAR(50) DEFAULT 'general',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ===== DEFAULT DATA =====

-- Default Admin (password: admin123 - CHANGE IMMEDIATELY!)
INSERT INTO admins (username, email, password_hash, role) VALUES
('admin', 'admin@skynity.com', '$2y$12$LJ3m4ys3Gz8y.eMKaEpOke5VQ8E2F5Y0CdG5ep/Y7gkMiZ3MGeOjO', 'superadmin');

-- Default Profiles
INSERT INTO profiles (name, speed_limit_up, speed_limit_down, session_timeout, idle_timeout) VALUES
('1-Hour-5M', '5M', '5M', '1h', '15m'),
('3-Hour-5M', '5M', '5M', '3h', '15m'),
('Daily-10M', '10M', '10M', '1d', '30m'),
('Weekly-10M', '10M', '10M', '7d', '1h'),
('Monthly-20M', '20M', '20M', '30d', '2h');

-- Default Settings
INSERT INTO settings (setting_key, setting_value, category) VALUES
('app_name', 'SKYNITY Hotspot', 'general'),
('currency', 'BDT', 'general'),
('currency_symbol', '৳', 'general'),
('voucher_prefix', 'SKY', 'voucher'),
('voucher_code_length', '8', 'voucher'),
('default_idle_timeout', '15m', 'hotspot'),
('timezone', 'Asia/Dhaka', 'general'),
('hotspot_login_url', 'http://hotspot.skynity.com/login', 'hotspot');
```

### 9.2 Access Database

```bash
# From VPS
docker exec -it skynity-db mysql -u skynity -p skynity_hotspot

# Or from host
mysql -h 127.0.0.1 -P 3306 -u skynity -p skynity_hotspot
```

---

## 10. Monitoring & Maintenance

### 10.1 Useful Commands

```bash
# ===== WireGuard =====
wg show                              # WG status
wg show wg0 latest-handshakes        # Last handshake time
wg show wg0 transfer                 # Data transferred

# ===== Docker / Dokploy =====
docker ps                            # Running containers
docker logs -f skynity-app           # App logs (follow)
docker stats                         # Resource usage
docker exec -it skynity-app bash     # Enter app container

# ===== System =====
htop                                 # Process monitor
df -h                                # Disk usage
free -h                              # Memory usage
ss -tulnp                            # Open ports
journalctl -u wg-quick@wg0 -f       # WireGuard logs

# ===== Network =====
ping 10.10.10.2                      # Ping MikroTik via WG
curl -s http://localhost:8080        # Test app
```

### 10.2 Auto-Backup Script

Create `/root/scripts/backup.sh`:

```bash
#!/bin/bash
BACKUP_DIR="/root/backups"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR

# Backup database
docker exec skynity-db mysqldump -u root -p"$DB_ROOT_PASSWORD" skynity_hotspot | gzip > "$BACKUP_DIR/db_$DATE.sql.gz"

# Backup WireGuard config
cp /etc/wireguard/wg0.conf "$BACKUP_DIR/wg0_$DATE.conf"

# Backup .env
docker exec skynity-app cat /var/www/html/.env > "$BACKUP_DIR/env_$DATE" 2>/dev/null

# Keep only last 30 backups
ls -t $BACKUP_DIR/db_*.sql.gz | tail -n +31 | xargs rm -f 2>/dev/null

echo "Backup completed: $DATE"
```

```bash
chmod +x /root/scripts/backup.sh

# Cron: Daily backup at 3 AM
crontab -e
# Add: 0 3 * * * /root/scripts/backup.sh >> /var/log/backup.log 2>&1
```

### 10.3 WireGuard Auto-Restart (if connection drops)

Create `/root/scripts/wg-monitor.sh`:

```bash
#!/bin/bash
# Monitor WireGuard tunnel and restart if needed
if ! ping -c 3 -W 5 10.10.10.2 > /dev/null 2>&1; then
    echo "$(date) - WireGuard tunnel down, restarting..."
    wg-quick down wg0
    sleep 2
    wg-quick up wg0
    echo "$(date) - WireGuard restarted"
fi
```

```bash
chmod +x /root/scripts/wg-monitor.sh

# Check every 5 minutes
crontab -e
# Add: */5 * * * * /root/scripts/wg-monitor.sh >> /var/log/wg-monitor.log 2>&1
```

---

## 11. Troubleshooting

### WireGuard Issues

| Problem | Solution |
|---|---|
| No handshake | Check keys match, port 51820 open on both sides, MikroTik endpoint IP correct |
| Handshake but no ping | Check AllowedIPs, IP forwarding enabled, firewall rules |
| Tunnel drops | Add PersistentKeepalive=25 on MikroTik peer, check Starlink stability |
| MTU issues | Lower MTU to 1380 on both sides |

```bash
# Debug WireGuard
wg show
tcpdump -i wg0 -n
journalctl -u wg-quick@wg0 --no-pager -n 50
```

### Dokploy Issues

| Problem | Solution |
|---|---|
| Build fails | Check Dockerfile syntax, docker logs |
| App not accessible | Check port mapping, Traefik config, firewall |
| DB connection error | Verify docker network, env variables |
| SSL not working | Check DNS propagation, Traefik logs |

```bash
# Dokploy logs
docker logs dokploy -f
docker logs dokploy-traefik -f
```

### MikroTik API Issues

| Problem | Solution |
|---|---|
| Connection refused | Check API service enabled, port 8728 open, user address restriction |
| Auth failed | Check API user credentials, group permissions |
| Timeout | Check WireGuard tunnel, MTU, firewall |

```bash
# Test API from VPS
docker exec skynity-app php -r "
\$fp = @fsockopen('10.10.10.2', 8728, \$errno, \$errstr, 5);
echo \$fp ? 'API port OPEN' : 'FAILED: '.\$errstr;
"
```

---

## 📋 Quick Reference Card

```
VPS IP:           46.202.166.89
Dokploy:          http://46.202.166.89:3000
WireGuard VPS:    10.10.10.1
WireGuard MikroTik: 10.10.10.2
MikroTik LAN:     192.168.88.0/24
MikroTik Router:  192.168.88.1
WG Port:          51820/UDP
App Port:         8080 (internal)
DB Port:          3306
MikroTik API:     8728
```

---

> **⚠️ Security Reminder:** এই গাইডের সব password ও key placeholder দিয়ে দেওয়া হয়েছে। Deploy এর আগে সব শক্তিশালী password দিয়ে replace করো!

---

*Last Updated: February 2026 | SKYNITY Hotspot Management System*
