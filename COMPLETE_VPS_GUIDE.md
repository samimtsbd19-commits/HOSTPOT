# 🖥️ VPS Foundation Setup — Ultimate Guide

## "একবার সেটাপ করো, যেকোনো প্রজেক্ট মিনিটে Deploy করো"

---

## 📋 সূচিপত্র

1. [Architecture & Vision](#1-architecture--vision)
2. [Phase 1: VPS Base Setup](#2-phase-1-vps-base-setup)
3. [Phase 2: WireGuard VPN Tunnel](#3-phase-2-wireguard-vpn)
4. [Phase 3: Dokploy Configuration](#4-phase-3-dokploy-configuration)
5. [Phase 4: Domain & SSL (Wildcard)](#5-phase-4-domain--ssl)
6. [Phase 5: Database Server (Shared)](#6-phase-5-shared-database)
7. [Phase 6: Deploy SKYNITY Hotspot](#7-phase-6-deploy-skynity)
8. [Phase 7: Deploy n8n Automation](#8-phase-7-deploy-n8n)
9. [Phase 8: New Project Template](#9-phase-8-any-new-project)
10. [Phase 9: Backup & Monitoring](#10-phase-9-backup--monitoring)
11. [Git Workflow: Local → GitHub → VPS](#11-git-workflow)
12. [Quick Reference Card](#12-quick-reference)
13. [Troubleshooting](#13-troubleshooting)

---

## 1. Architecture & Vision

```
┌──────────────────────────────────────────────────────────────┐
│                    YOUR VPS (46.202.166.89)                  │
│                                                              │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    DOKPLOY (Port 3000)                  │ │
│  │              Manages ALL your projects                  │ │
│  ├─────────────────────────────────────────────────────────┤ │
│  │                                                         │ │
│  │  ┌─────────────┐  ┌──────────┐  ┌──────────────────┐   │ │
│  │  │  SKYNITY    │  │   n8n    │  │  Future Project  │   │ │
│  │  │  Hotspot    │  │  Auto    │  │  (anything!)     │   │ │
│  │  │  :8080      │  │  :5678   │  │  :XXXX           │   │ │
│  │  └──────┬──────┘  └────┬─────┘  └────────┬─────────┘   │ │
│  │         │              │                  │             │ │
│  │  ┌──────┴──────────────┴──────────────────┴─────────┐   │ │
│  │  │           TRAEFIK (Reverse Proxy)                │   │ │
│  │  │     hotspot.skynity.com → :8080                  │   │ │
│  │  │     n8n.skynity.com     → :5678                  │   │ │
│  │  │     app.skynity.com     → :XXXX                  │   │ │
│  │  │     Auto SSL (Let's Encrypt) ✅                   │   │ │
│  │  └──────────────────────────────────────────────────┘   │ │
│  │                                                         │ │
│  │  ┌──────────────┐  ┌──────────────┐                     │ │
│  │  │   MySQL 8    │  │  PostgreSQL  │                     │ │
│  │  │   (Shared)   │  │  (for n8n)   │                     │ │
│  │  │   :3306      │  │  :5432       │                     │ │
│  │  └──────────────┘  └──────────────┘                     │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌──────────────┐                                            │
│  │  WireGuard   │◄──── Encrypted Tunnel ───► MikroTik       │
│  │  10.10.10.1  │                            10.10.10.2     │
│  │  :51820/UDP  │                            (via Starlink) │
│  └──────────────┘                                            │
│                                                              │
│  ┌──────────────┐                                            │
│  │   UFW        │  SSH:22 | HTTP:80 | HTTPS:443             │
│  │   Firewall   │  WG:51820 | Dokploy:3000                  │
│  └──────────────┘                                            │
└──────────────────────────────────────────────────────────────┘
```

**মূল ধারণা:** Dokploy = তোমার নিজস্ব "Vercel/Railway" — GitHub push করলেই auto deploy!

---

## 2. Phase 1: VPS Base Setup

### 2.1 SSH Login

```bash
ssh root@46.202.166.89
```

### 2.2 Full System Update

```bash
apt update && apt upgrade -y && apt autoremove -y
```

### 2.3 Set Timezone & Locale

```bash
timedatectl set-timezone Asia/Dhaka
locale-gen en_US.UTF-8 bn_BD.UTF-8
```

### 2.4 Install All Essential Tools

```bash
apt install -y \
  curl wget git nano htop ncdu tree \
  ufw fail2ban \
  software-properties-common \
  ca-certificates gnupg lsb-release \
  wireguard wireguard-tools \
  zip unzip jq \
  cron logrotate
```

### 2.5 Create Swap (2GB — important for low-RAM VPS)

```bash
# Check current
free -h

# Create 2GB swap
fallocate -l 2G /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile

# Permanent
echo '/swapfile none swap sw 0 0' >> /etc/fstab

# Optimize swap usage
echo 'vm.swappiness=10' >> /etc/sysctl.conf
sysctl -p
```

### 2.6 SSH Hardening

```bash
# Create deploy user
adduser shamim
usermod -aG sudo shamim

# Setup SSH keys (run on YOUR LOCAL PC)
# ssh-keygen -t ed25519 -C "shamim@skynity"
# ssh-copy-id -i ~/.ssh/id_ed25519.pub root@46.202.166.89
# ssh-copy-id -i ~/.ssh/id_ed25519.pub shamim@46.202.166.89

# Harden SSH config
cat >> /etc/ssh/sshd_config << 'EOF'

# SKYNITY SSH Hardening
PermitRootLogin prohibit-password
PasswordAuthentication no
MaxAuthTries 3
ClientAliveInterval 300
ClientAliveCountMax 2
EOF

systemctl restart sshd
```

### 2.7 UFW Firewall

```bash
ufw default deny incoming
ufw default allow outgoing

# Essential ports
ufw allow 22/tcp comment "SSH"
ufw allow 80/tcp comment "HTTP"
ufw allow 443/tcp comment "HTTPS"
ufw allow 51820/udp comment "WireGuard"
ufw allow 3000/tcp comment "Dokploy Dashboard"

# Enable
ufw --force enable
ufw status numbered
```

### 2.8 Fail2Ban

```bash
cat > /etc/fail2ban/jail.local << 'EOF'
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 5
ignoreip = 127.0.0.1/8 10.10.10.0/24

[sshd]
enabled = true
port = ssh
maxretry = 3
bantime = 86400
EOF

systemctl enable fail2ban
systemctl restart fail2ban
```

### 2.9 Create Directory Structure

```bash
# Standard directory structure for all projects
mkdir -p /root/scripts
mkdir -p /root/backups
mkdir -p /root/configs
mkdir -p /var/log/skynity

echo "✅ Phase 1 Complete — VPS Base Ready"
```

---

## 3. Phase 2: WireGuard VPN

### 3.1 Generate All Keys

```bash
cd /etc/wireguard

# VPS keys
wg genkey | tee server_private.key | wg pubkey > server_public.key
chmod 600 server_private.key

# MikroTik keys
wg genkey | tee mikrotik_private.key | wg pubkey > mikrotik_public.key
chmod 600 mikrotik_private.key

# Display all keys — SAVE THESE!
echo ""
echo "╔══════════════════════════════════════╗"
echo "║     SAVE THESE KEYS SOMEWHERE!       ║"
echo "╚══════════════════════════════════════╝"
echo ""
echo "VPS Private Key:"
cat server_private.key
echo ""
echo "VPS Public Key:"
cat server_public.key
echo ""
echo "MikroTik Private Key:"
cat mikrotik_private.key
echo ""
echo "MikroTik Public Key:"
cat mikrotik_public.key
echo ""
```

### 3.2 VPS WireGuard Config

```bash
# Get your main network interface name
ip route show default | awk '{print $5}'
# Usually: eth0 or ens3 or enp1s0
# Replace "eth0" below with YOUR interface name

cat > /etc/wireguard/wg0.conf << 'EOF'
[Interface]
Address = 10.10.10.1/24
ListenPort = 51820
PrivateKey = PASTE_VPS_PRIVATE_KEY_HERE

# NAT & Forwarding
PostUp = iptables -A FORWARD -i wg0 -j ACCEPT; iptables -A FORWARD -o wg0 -j ACCEPT; iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT; iptables -D FORWARD -o wg0 -j ACCEPT; iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE

# MikroTik Router
[Peer]
PublicKey = PASTE_MIKROTIK_PUBLIC_KEY_HERE
AllowedIPs = 10.10.10.2/32, 192.168.88.0/24
EOF
```

> ⚠️ `eth0` তোমার VPS-এর interface name দিয়ে replace করো। `ip route show default` দিয়ে চেক করো।

### 3.3 Enable IP Forwarding & Start

```bash
# Enable forwarding
echo "net.ipv4.ip_forward = 1" >> /etc/sysctl.conf
sysctl -p

# Start WireGuard
wg-quick up wg0
systemctl enable wg-quick@wg0

# Verify
wg show
```

### 3.4 MikroTik Side (WinBox/Terminal)

```
# ========= MikroTik WireGuard Setup =========

# 1. Create WireGuard Interface
/interface wireguard add listen-port=51820 mtu=1420 name=wireguard1 private-key="PASTE_MIKROTIK_PRIVATE_KEY_HERE"

# 2. Add VPS as Peer
/interface wireguard peers add \
  allowed-address=10.10.10.0/24 \
  endpoint-address=46.202.166.89 \
  endpoint-port=51820 \
  interface=wireguard1 \
  persistent-keepalive=25 \
  public-key="PASTE_VPS_PUBLIC_KEY_HERE"

# 3. Assign IP
/ip address add address=10.10.10.2/24 interface=wireguard1

# 4. Firewall Rules
/ip firewall filter
add chain=input action=accept protocol=udp dst-port=51820 comment="WireGuard"
add chain=forward action=accept in-interface=wireguard1 comment="WG Forward In"
add chain=forward action=accept out-interface=wireguard1 comment="WG Forward Out"
add chain=input action=accept src-address=10.10.10.1 protocol=tcp dst-port=8728 comment="VPS MikroTik API"

# 5. Route
/ip route add dst-address=10.10.10.0/24 gateway=wireguard1

# 6. NAT
/ip firewall nat add chain=srcnat out-interface=wireguard1 action=masquerade comment="WG NAT"

# 7. Dedicated API User
/user group add name=skynity-api policy=read,write,api,!ftp,!ssh,!telnet,!winbox,!web,!reboot,!policy,!sensitive
/user add name=skynity-api password=YOUR_STRONG_API_PASSWORD group=skynity-api
/user set [find name=skynity-api] address=10.10.10.1/32

# 8. Enable API
/ip service set api address=10.10.10.0/24 disabled=no
```

### 3.5 Verify Tunnel

```bash
# VPS থেকে:
ping -c 5 10.10.10.2
# ✅ Reply আসলে tunnel working!

# MikroTik থেকে:
/ping 10.10.10.1 count=5
```

### 3.6 Auto-Recovery Script

```bash
cat > /root/scripts/wg-monitor.sh << 'SCRIPT'
#!/bin/bash
if ! ping -c 3 -W 5 10.10.10.2 > /dev/null 2>&1; then
    echo "$(date) - WG tunnel down, restarting..." >> /var/log/skynity/wg-monitor.log
    wg-quick down wg0 2>/dev/null
    sleep 3
    wg-quick up wg0
fi
SCRIPT

chmod +x /root/scripts/wg-monitor.sh

# Every 5 min check
(crontab -l 2>/dev/null; echo "*/5 * * * * /root/scripts/wg-monitor.sh") | crontab -

echo "✅ Phase 2 Complete — WireGuard Tunnel Ready"
```

---

## 4. Phase 3: Dokploy Configuration

> তোমার Dokploy (v0.26.7) already installed আছে। এখন configure করবো।

### 4.1 Access Dokploy

```
http://46.202.166.89:3000
```

### 4.2 Connect GitHub

1. **Settings** (sidebar) → **Git** → **GitHub**
2. Click **"Connect GitHub"**
3. Authorize Dokploy to access your repositories
4. Select repos: `samimtsbd19-commits/SKYNITY_HOTSPOT` (+ any future repos)

### 4.3 Setup Git Webhook (Auto Deploy on Push)

Dokploy does this automatically when you connect GitHub. But verify:

1. Go to GitHub repo → **Settings** → **Webhooks**
2. You should see: `http://46.202.166.89:3000/api/webhook/...`
3. Events: `push` events

**এর মানে:** তুমি local থেকে `git push` করলেই VPS-এ auto deploy হবে! 🚀

### 4.4 Configure Traefik (Built into Dokploy)

Dokploy-তে Traefik auto-configured থাকে। তবে verify করো:

1. **Settings** → **Web Server**
2. Ensure Traefik is running
3. HTTPS: Let's Encrypt enabled

### 4.5 Create Docker Network for Shared Services

```bash
# SSH into VPS
docker network create shared-services 2>/dev/null || true
```

```
✅ Phase 3 Complete — Dokploy Ready for Projects
```

---

## 5. Phase 4: Domain & SSL

### 5.1 DNS Records (at your domain registrar)

Add these A records pointing to `46.202.166.89`:

| Type | Name | Value | TTL |
|---|---|---|---|
| A | `skynity.com` | 46.202.166.89 | Auto |
| A | `*.skynity.com` | 46.202.166.89 | Auto |

> **Wildcard `*`** মানে: `hotspot.skynity.com`, `n8n.skynity.com`, `app.skynity.com` — সব automatically কাজ করবে!

### 5.2 Verify DNS

```bash
# Wait 5-10 min then check:
dig hotspot.skynity.com +short
dig n8n.skynity.com +short
# Should return: 46.202.166.89
```

### 5.3 SSL Auto-Setup

Dokploy + Traefik automatically handles Let's Encrypt SSL. When you add a domain to any app in Dokploy, it auto-generates the SSL certificate.

```
✅ Phase 4 Complete — Domain & SSL Ready
```

---

## 6. Phase 5: Shared Database

### 6.1 Create Shared MySQL via Dokploy

In Dokploy Dashboard:

1. **Projects** → **+ Create Project** → Name: `Shared-Infrastructure`
2. Inside project → **+ Create Service** → **Database** → **MySQL**
3. Configure:
   - Name: `shared-mysql`
   - Version: `8.0`
   - Root Password: `STRONG_ROOT_PASSWORD`
   - Port: `3306` (expose internally only)

Or via CLI:

```bash
docker run -d \
  --name shared-mysql \
  --restart unless-stopped \
  --network shared-services \
  -e MYSQL_ROOT_PASSWORD=YOUR_ROOT_PASSWORD \
  -e MYSQL_CHARSET=utf8mb4 \
  -v mysql-data:/var/lib/mysql \
  -p 127.0.0.1:3306:3306 \
  mysql:8.0 \
  --character-set-server=utf8mb4 \
  --collation-server=utf8mb4_unicode_ci \
  --innodb-buffer-pool-size=256M
```

### 6.2 Create Shared PostgreSQL (for n8n and future)

```bash
docker run -d \
  --name shared-postgres \
  --restart unless-stopped \
  --network shared-services \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=YOUR_PG_PASSWORD \
  -e POSTGRES_DB=postgres \
  -v postgres-data:/var/lib/postgresql/data \
  -p 127.0.0.1:5432:5432 \
  postgres:16-alpine
```

### 6.3 Create Project Databases

```bash
# MySQL — SKYNITY database
docker exec -i shared-mysql mysql -u root -pYOUR_ROOT_PASSWORD << 'SQL'
CREATE DATABASE IF NOT EXISTS skynity_hotspot CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'skynity'@'%' IDENTIFIED BY 'SKYNITY_DB_PASSWORD';
GRANT ALL PRIVILEGES ON skynity_hotspot.* TO 'skynity'@'%';
FLUSH PRIVILEGES;
SQL

# PostgreSQL — n8n database
docker exec -i shared-postgres psql -U admin << 'SQL'
CREATE DATABASE n8n;
CREATE USER n8n_user WITH PASSWORD 'N8N_DB_PASSWORD';
GRANT ALL PRIVILEGES ON DATABASE n8n TO n8n_user;
SQL

echo "✅ Phase 5 Complete — Databases Ready"
```

---

## 7. Phase 6: Deploy SKYNITY Hotspot

### 7.1 Dokploy-তে Project Create

1. **Dokploy Dashboard** → **+ Create Project**
2. Name: `SKYNITY-Hotspot`
3. Inside → **+ Create Service** → **Application**

### 7.2 Application Settings

| Setting | Value |
|---|---|
| **Source** | GitHub |
| **Repository** | `samimtsbd19-commits/SKYNITY_HOTSPOT` |
| **Branch** | `master` |
| **Build Type** | Dockerfile |
| **Dockerfile Path** | `./Dockerfile` |

### 7.3 Environment Variables

Dokploy → App → **Environment** tab:

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://hotspot.skynity.com

DB_HOST=shared-mysql
DB_PORT=3306
DB_DATABASE=skynity_hotspot
DB_USERNAME=skynity
DB_PASSWORD=SKYNITY_DB_PASSWORD

MIKROTIK_HOST=10.10.10.2
MIKROTIK_PORT=8728
MIKROTIK_USERNAME=skynity-api
MIKROTIK_PASSWORD=YOUR_API_PASSWORD

VOUCHER_PREFIX=SKY
```

### 7.4 Domain Setup

Dokploy → App → **Domains** tab:
- Add: `hotspot.skynity.com`
- HTTPS: ✅ Enable
- Certificate: Let's Encrypt (auto)

### 7.5 Network

Dokploy → App → **Advanced** → Add to network: `shared-services`

### 7.6 Deploy!

Click **"Deploy"** → Wait for build → Check logs

```bash
# Verify
curl -I https://hotspot.skynity.com
```

---

## 8. Phase 7: Deploy n8n

### 8.1 Create n8n in Dokploy

1. **Dokploy** → `Shared-Infrastructure` project (or new project)
2. **+ Create Service** → **Application** → **Docker Image**
3. Image: `n8nio/n8n:latest`

### 8.2 n8n Environment Variables

```env
N8N_HOST=n8n.skynity.com
N8N_PORT=5678
N8N_PROTOCOL=https
WEBHOOK_URL=https://n8n.skynity.com/

DB_TYPE=postgresdb
DB_POSTGRESDB_HOST=shared-postgres
DB_POSTGRESDB_PORT=5432
DB_POSTGRESDB_DATABASE=n8n
DB_POSTGRESDB_USER=n8n_user
DB_POSTGRESDB_PASSWORD=N8N_DB_PASSWORD

N8N_BASIC_AUTH_ACTIVE=true
N8N_BASIC_AUTH_USER=admin
N8N_BASIC_AUTH_PASSWORD=YOUR_N8N_PASSWORD

GENERIC_TIMEZONE=Asia/Dhaka
TZ=Asia/Dhaka

N8N_ENCRYPTION_KEY=generate-random-32-char-string
```

### 8.3 n8n Volumes

```
/home/node/.n8n → n8n-data (persistent)
```

### 8.4 n8n Domain

- Domain: `n8n.skynity.com`
- HTTPS: ✅
- Port: `5678`

### 8.5 n8n Network

Add to: `shared-services` (so it can reach postgres)

### 8.6 Deploy → Access

```
https://n8n.skynity.com
```

### 8.7 Useful n8n Workflows for SKYNITY

| Workflow | Description |
|---|---|
| **User Expiry Checker** | Every hour check MikroTik, disable expired users |
| **SMS Notification** | Send SMS when voucher activated or expiring |
| **Daily Revenue Report** | Aggregate payments, send summary to Telegram |
| **Backup Trigger** | Daily DB backup to Google Drive |
| **Uptime Monitor** | Check MikroTik connectivity every 5 min |

---

## 9. Phase 8: Any New Project — Template

### 🔥 এই Template Follow করলে যেকোনো নতুন প্রজেক্ট 10 মিনিটে Deploy!

### Step 1: Local এ Project Create

```bash
mkdir my-new-project
cd my-new-project
git init
```

### Step 2: Dockerfile Create (যেকোনো stack এর জন্য)

**PHP Project:**
```dockerfile
FROM php:8.2-apache
RUN docker-php-ext-install pdo pdo_mysql
RUN a2enmod rewrite
COPY . /var/www/html/
RUN chown -R www-data:www-data /var/www/html
EXPOSE 80
```

**Node.js Project:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
EXPOSE 3000
CMD ["node", "index.js"]
```

**Python Project:**
```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["python", "app.py"]
```

**Next.js / React:**
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json .
EXPOSE 3000
CMD ["npm", "start"]
```

**Static Site (HTML/CSS/JS):**
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html/
EXPOSE 80
```

### Step 3: Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/samimtsbd19-commits/my-new-project.git
git branch -M main
git push -u origin main
```

### Step 4: Dokploy-তে Add

1. **+ Create Project** → name it
2. **+ Create Service** → **Application**
3. Source: **GitHub** → Select repo
4. Build: **Dockerfile**
5. Add **Environment Variables**
6. Add **Domain**: `myapp.skynity.com`
7. Enable **HTTPS**
8. Network: `shared-services` (if needs DB)
9. Click **Deploy** 🚀

### Step 5: Future Updates

```bash
# Local change করো
git add .
git commit -m "Update feature X"
git push

# ✅ Dokploy auto-deploy করবে! (webhook configured)
# অথবা Dokploy dashboard থেকে manual deploy
```

---

## 10. Phase 9: Backup & Monitoring

### 10.1 Complete Backup Script

```bash
cat > /root/scripts/full-backup.sh << 'SCRIPT'
#!/bin/bash
set -e

BACKUP_DIR="/root/backups"
DATE=$(date +%Y%m%d_%H%M%S)
KEEP_DAYS=30

mkdir -p "$BACKUP_DIR"

echo "[$DATE] Starting backup..."

# 1. MySQL Backup
echo "  → MySQL databases..."
docker exec shared-mysql mysqldump -u root -p"$MYSQL_ROOT_PASS" --all-databases | gzip > "$BACKUP_DIR/mysql_all_$DATE.sql.gz"

# 2. PostgreSQL Backup
echo "  → PostgreSQL databases..."
docker exec shared-postgres pg_dumpall -U admin | gzip > "$BACKUP_DIR/postgres_all_$DATE.sql.gz"

# 3. WireGuard Config
echo "  → WireGuard config..."
cp /etc/wireguard/wg0.conf "$BACKUP_DIR/wg0_$DATE.conf"

# 4. Dokploy Config
echo "  → Dokploy data..."
docker cp dokploy:/app/data "$BACKUP_DIR/dokploy_data_$DATE" 2>/dev/null || true

# 5. Docker volumes list
echo "  → Volume list..."
docker volume ls > "$BACKUP_DIR/volumes_$DATE.txt"

# 6. Cleanup old backups
find "$BACKUP_DIR" -name "*.gz" -mtime +$KEEP_DAYS -delete
find "$BACKUP_DIR" -name "*.conf" -mtime +$KEEP_DAYS -delete

echo "[$DATE] Backup complete!"
echo "  Location: $BACKUP_DIR"
du -sh "$BACKUP_DIR"
SCRIPT

chmod +x /root/scripts/full-backup.sh

# Set MYSQL_ROOT_PASS
echo 'export MYSQL_ROOT_PASS="YOUR_ROOT_PASSWORD"' >> /root/.bashrc

# Daily backup at 3 AM
(crontab -l 2>/dev/null; echo "0 3 * * * MYSQL_ROOT_PASS=YOUR_ROOT_PASSWORD /root/scripts/full-backup.sh >> /var/log/skynity/backup.log 2>&1") | crontab -
```

### 10.2 Health Monitor Script

```bash
cat > /root/scripts/health-check.sh << 'SCRIPT'
#!/bin/bash
LOG="/var/log/skynity/health.log"
ALERT=false

echo "$(date) — Health Check" >> $LOG

# Check Docker
if ! docker info > /dev/null 2>&1; then
    echo "  ❌ Docker is DOWN!" >> $LOG
    ALERT=true
fi

# Check WireGuard
if ! ping -c 2 -W 3 10.10.10.2 > /dev/null 2>&1; then
    echo "  ❌ WireGuard tunnel DOWN!" >> $LOG
    wg-quick down wg0 2>/dev/null; sleep 2; wg-quick up wg0
    echo "  🔄 WireGuard restarted" >> $LOG
    ALERT=true
fi

# Check MySQL
if ! docker exec shared-mysql mysqladmin ping -h localhost > /dev/null 2>&1; then
    echo "  ❌ MySQL is DOWN!" >> $LOG
    docker restart shared-mysql
    ALERT=true
fi

# Check Disk Space
DISK_USAGE=$(df / | awk 'NR==2 {print $5}' | sed 's/%//')
if [ "$DISK_USAGE" -gt 85 ]; then
    echo "  ⚠️ Disk usage: ${DISK_USAGE}%" >> $LOG
    # Clean Docker
    docker system prune -f >> $LOG 2>&1
    ALERT=true
fi

# Check RAM
RAM_USAGE=$(free | awk '/Mem:/ {printf "%.0f", $3/$2*100}')
if [ "$RAM_USAGE" -gt 90 ]; then
    echo "  ⚠️ RAM usage: ${RAM_USAGE}%" >> $LOG
    ALERT=true
fi

if [ "$ALERT" = false ]; then
    echo "  ✅ All systems healthy" >> $LOG
fi
SCRIPT

chmod +x /root/scripts/health-check.sh

# Every 10 minutes
(crontab -l 2>/dev/null; echo "*/10 * * * * /root/scripts/health-check.sh") | crontab -
```

### 10.3 Docker Cleanup (Weekly)

```bash
cat > /root/scripts/docker-cleanup.sh << 'SCRIPT'
#!/bin/bash
echo "$(date) - Docker cleanup starting..."
docker system prune -af --volumes --filter "until=168h"
docker image prune -af --filter "until=168h"
echo "$(date) - Docker cleanup done"
docker system df
SCRIPT

chmod +x /root/scripts/docker-cleanup.sh

# Weekly Sunday 4 AM
(crontab -l 2>/dev/null; echo "0 4 * * 0 /root/scripts/docker-cleanup.sh >> /var/log/skynity/cleanup.log 2>&1") | crontab -
```

---

## 11. Git Workflow

### Complete Flow: Local → GitHub → VPS (Auto)

```
┌──────────┐    git push    ┌──────────┐    webhook    ┌──────────┐
│  LOCAL    │ ─────────────► │  GITHUB  │ ────────────► │   VPS    │
│  PC      │                │  Repo    │               │  Dokploy │
│          │                │          │               │  Auto    │
│ code     │                │ master/  │               │  Build   │
│ edit     │                │ main     │               │  Deploy  │
└──────────┘                └──────────┘               └──────────┘
```

### 11.1 First Time Setup (Local PC)

```bash
# Install Git
# Windows: https://git-scm.com/download/win
# Mac: brew install git
# Linux: apt install git

# Config
git config --global user.name "Shamim Khan"
git config --global user.email "samimtsbd19@gmail.com"

# SSH Key for GitHub (recommended)
ssh-keygen -t ed25519 -C "samimtsbd19@gmail.com"
cat ~/.ssh/id_ed25519.pub
# Copy this → GitHub → Settings → SSH Keys → Add

# Test
ssh -T git@github.com
```

### 11.2 New Project Workflow

```bash
# === LOCAL ===
mkdir my-awesome-project
cd my-awesome-project

# Initialize
git init
echo "# My Project" > README.md

# Create Dockerfile (use templates from Phase 8)
# Write your code...

# First commit
git add .
git commit -m "Initial commit"

# Create repo on GitHub (via browser or gh CLI)
# gh repo create my-awesome-project --public

# Connect & push
git remote add origin git@github.com:samimtsbd19-commits/my-awesome-project.git
git branch -M main
git push -u origin main

# === DOKPLOY ===
# 1. Create project & app in Dokploy
# 2. Connect GitHub repo
# 3. Add env vars & domain
# 4. Deploy!

# === FUTURE UPDATES ===
# Edit code locally...
git add .
git commit -m "Add new feature"
git push
# ✅ Auto deploys to VPS!
```

### 11.3 Existing Project (SKYNITY)

```bash
# Clone
git clone git@github.com:samimtsbd19-commits/SKYNITY_HOTSPOT.git
cd SKYNITY_HOTSPOT

# Add new files (Dockerfile, .env.example, etc.)
cp ~/Downloads/Dockerfile .
cp ~/Downloads/docker-compose.yml .
cp ~/Downloads/.gitignore .
cp ~/Downloads/.env.example .
cp ~/Downloads/.htaccess .
mkdir -p database
cp ~/Downloads/schema.sql database/

# Commit & push
git add .
git commit -m "Add Docker deployment configs, DB schema, security files"
git push origin master

# ✅ Dokploy will auto-redeploy!
```

### 11.4 Branching Strategy (Recommended)

```bash
# Feature development
git checkout -b feature/voucher-system
# ... work on it ...
git add . && git commit -m "Add voucher generator"
git push origin feature/voucher-system

# Merge to master (via GitHub PR or locally)
git checkout master
git merge feature/voucher-system
git push origin master
# ✅ Production deploy triggers

# Hotfix
git checkout -b hotfix/login-bug
# ... fix it ...
git push origin hotfix/login-bug
git checkout master && git merge hotfix/login-bug
git push
```

---

## 12. Quick Reference Card

### 🔗 URLs

```
Dokploy:        http://46.202.166.89:3000
SKYNITY App:    https://hotspot.skynity.com
n8n:            https://n8n.skynity.com
```

### 🌐 Network

```
VPS Public IP:     46.202.166.89
WireGuard VPS:     10.10.10.1
WireGuard MikroTik: 10.10.10.2
MikroTik LAN:     192.168.88.0/24
```

### 🔌 Ports

```
22    — SSH
80    — HTTP
443   — HTTPS
3000  — Dokploy
3306  — MySQL (localhost only)
5432  — PostgreSQL (localhost only)
5678  — n8n (via Traefik)
8080  — SKYNITY App (via Traefik)
8728  — MikroTik API (via WireGuard)
51820 — WireGuard UDP
```

### ⚡ Common Commands

```bash
# WireGuard
wg show                          # Status
wg-quick down wg0 && wg-quick up wg0  # Restart

# Docker
docker ps                        # Running containers
docker logs -f <name>            # Follow logs
docker exec -it <name> bash      # Enter container
docker stats                     # Resource usage
docker system df                 # Disk usage

# Database
docker exec -it shared-mysql mysql -u root -p    # MySQL CLI
docker exec -it shared-postgres psql -U admin     # PostgreSQL CLI

# Backup
/root/scripts/full-backup.sh     # Manual backup
ls -lh /root/backups/            # View backups

# Health
/root/scripts/health-check.sh    # Manual health check
tail -f /var/log/skynity/*.log   # View logs

# Firewall
ufw status                       # Firewall rules
fail2ban-client status sshd      # Banned IPs
```

### 🆕 New Project Checklist

```
☐ Create Dockerfile
☐ Push to GitHub
☐ Create project in Dokploy
☐ Add GitHub repo as source
☐ Set environment variables
☐ Create database (if needed)
☐ Add domain in Dokploy
☐ Enable HTTPS
☐ Join shared-services network (if needs DB)
☐ Deploy!
☐ Verify with curl
```

---

## 13. Troubleshooting

### Common Issues

| Problem | Fix |
|---|---|
| WireGuard no handshake | Check keys match, port 51820 UDP open both sides |
| WireGuard handshake but no ping | Check AllowedIPs, ip_forward enabled |
| Dokploy build fails | Check Dockerfile, view build logs |
| App can't reach MySQL | Ensure both on `shared-services` network |
| SSL cert not generating | Check DNS propagation: `dig domain.com` |
| Port already in use | `ss -tulnp \| grep PORT` → find & stop conflicting service |
| Out of disk space | `docker system prune -af` → clean unused images |
| Container keeps restarting | `docker logs <name>` → check error |
| Can't SSH | Check fail2ban: `fail2ban-client status sshd` |
| Slow VPS | `htop` → check CPU/RAM, consider upgrading |

### Debug Commands

```bash
# Network debug
curl -v https://hotspot.skynity.com
docker network inspect shared-services
docker exec skynity-app ping shared-mysql

# Docker debug
docker inspect <container>
docker logs --tail 100 <container>

# System debug
journalctl -xe
dmesg | tail -20
df -h && free -h
```

---

## ✅ Final Cron Summary

```bash
# View all crons
crontab -l

# Expected output:
*/5 * * * *  /root/scripts/wg-monitor.sh                    # WG auto-fix
*/10 * * * * /root/scripts/health-check.sh                   # Health check
0 3 * * *    /root/scripts/full-backup.sh                    # Daily backup 3AM
0 4 * * 0    /root/scripts/docker-cleanup.sh                 # Weekly cleanup Sun 4AM
```

---

> **🎉 এই গাইড follow করলে তোমার VPS হবে তোমার নিজস্ব Cloud Platform!**
> 
> যেকোনো নতুন প্রজেক্ট? → Dockerfile লেখো → GitHub push → Dokploy deploy → Done! 🚀

---

*SKYNITY Infrastructure Guide v1.0 | February 2026*
