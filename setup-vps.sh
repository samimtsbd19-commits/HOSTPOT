#!/bin/bash
# ============================================
# SKYNITY VPS Foundation Setup Script
# Run: bash setup-vps.sh
# ============================================

set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${CYAN}"
echo "╔══════════════════════════════════════════╗"
echo "║     SKYNITY VPS Foundation Setup         ║"
echo "║     One-time setup for all projects      ║"
echo "╚══════════════════════════════════════════╝"
echo -e "${NC}"

# ============================================
# Phase 1: System Base
# ============================================
echo -e "${YELLOW}[Phase 1/5] System Base Setup...${NC}"

echo "→ Updating system..."
apt update && apt upgrade -y

echo "→ Setting timezone..."
timedatectl set-timezone Asia/Dhaka

echo "→ Installing essential packages..."
apt install -y \
  curl wget git nano htop ncdu tree \
  ufw fail2ban \
  software-properties-common \
  ca-certificates gnupg lsb-release \
  wireguard wireguard-tools \
  zip unzip jq \
  cron logrotate

echo "→ Creating swap (2GB)..."
if [ ! -f /swapfile ]; then
    fallocate -l 2G /swapfile
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    echo '/swapfile none swap sw 0 0' >> /etc/fstab
    echo 'vm.swappiness=10' >> /etc/sysctl.conf
    echo "  ✅ Swap created"
else
    echo "  ℹ️  Swap already exists"
fi

echo "→ Enabling IP forwarding..."
if ! grep -q "net.ipv4.ip_forward = 1" /etc/sysctl.conf; then
    echo "net.ipv4.ip_forward = 1" >> /etc/sysctl.conf
fi
sysctl -p

echo "→ Creating directory structure..."
mkdir -p /root/scripts /root/backups /root/configs /var/log/skynity

echo -e "${GREEN}  ✅ Phase 1 Complete${NC}"

# ============================================
# Phase 2: Firewall
# ============================================
echo -e "${YELLOW}[Phase 2/5] Firewall & Security...${NC}"

echo "→ Configuring UFW..."
ufw --force reset > /dev/null 2>&1
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp comment "SSH"
ufw allow 80/tcp comment "HTTP"
ufw allow 443/tcp comment "HTTPS"
ufw allow 51820/udp comment "WireGuard"
ufw allow 3000/tcp comment "Dokploy"
ufw --force enable

echo "→ Setting up Fail2Ban..."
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

echo -e "${GREEN}  ✅ Phase 2 Complete${NC}"

# ============================================
# Phase 3: WireGuard Keys
# ============================================
echo -e "${YELLOW}[Phase 3/5] WireGuard Key Generation...${NC}"

cd /etc/wireguard

if [ ! -f server_private.key ]; then
    echo "→ Generating VPS keys..."
    wg genkey | tee server_private.key | wg pubkey > server_public.key
    chmod 600 server_private.key

    echo "→ Generating MikroTik keys..."
    wg genkey | tee mikrotik_private.key | wg pubkey > mikrotik_public.key
    chmod 600 mikrotik_private.key

    # Save to reference file
    cat > /root/configs/wireguard-keys.txt << KEYS
╔══════════════════════════════════════════╗
║  WireGuard Keys — KEEP THIS SAFE!       ║
╚══════════════════════════════════════════╝

VPS Private Key:
$(cat server_private.key)

VPS Public Key:
$(cat server_public.key)

MikroTik Private Key:
$(cat mikrotik_private.key)

MikroTik Public Key:
$(cat mikrotik_public.key)

Generated: $(date)
KEYS

    chmod 600 /root/configs/wireguard-keys.txt
    echo "  ✅ Keys saved to /root/configs/wireguard-keys.txt"
else
    echo "  ℹ️  Keys already exist"
fi

echo -e "${GREEN}  ✅ Phase 3 Complete${NC}"

# ============================================
# Phase 4: WireGuard Config Template
# ============================================
echo -e "${YELLOW}[Phase 4/5] WireGuard Config...${NC}"

# Detect network interface
IFACE=$(ip route show default | awk '{print $5}' | head -1)
echo "  Detected interface: $IFACE"

VPS_PRIV=$(cat /etc/wireguard/server_private.key)
MT_PUB=$(cat /etc/wireguard/mikrotik_public.key)

if [ ! -f /etc/wireguard/wg0.conf ]; then
    cat > /etc/wireguard/wg0.conf << EOF
[Interface]
Address = 10.10.10.1/24
ListenPort = 51820
PrivateKey = $VPS_PRIV

PostUp = iptables -A FORWARD -i wg0 -j ACCEPT; iptables -A FORWARD -o wg0 -j ACCEPT; iptables -t nat -A POSTROUTING -o $IFACE -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT; iptables -D FORWARD -o wg0 -j ACCEPT; iptables -t nat -D POSTROUTING -o $IFACE -j MASQUERADE

[Peer]
PublicKey = $MT_PUB
AllowedIPs = 10.10.10.2/32, 192.168.88.0/24
EOF

    echo "  ✅ WireGuard config created with auto-detected interface: $IFACE"
else
    echo "  ℹ️  Config already exists"
fi

echo "→ Starting WireGuard..."
wg-quick up wg0 2>/dev/null || echo "  ℹ️  WireGuard already running or waiting for peer"
systemctl enable wg-quick@wg0

echo -e "${GREEN}  ✅ Phase 4 Complete${NC}"

# ============================================
# Phase 5: Helper Scripts & Docker Network
# ============================================
echo -e "${YELLOW}[Phase 5/5] Helper Scripts & Docker...${NC}"

echo "→ Creating shared Docker network..."
docker network create shared-services 2>/dev/null || echo "  ℹ️  Network already exists"

echo "→ Creating WireGuard monitor script..."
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

echo "→ Creating health check script..."
cat > /root/scripts/health-check.sh << 'SCRIPT'
#!/bin/bash
LOG="/var/log/skynity/health.log"
echo "$(date) — Health Check" >> $LOG

# Docker
if ! docker info > /dev/null 2>&1; then echo "  ❌ Docker DOWN" >> $LOG; fi

# WireGuard
if ! ping -c 2 -W 3 10.10.10.2 > /dev/null 2>&1; then
    echo "  ❌ WG DOWN — restarting" >> $LOG
    wg-quick down wg0 2>/dev/null; sleep 2; wg-quick up wg0
else
    echo "  ✅ WG OK" >> $LOG
fi

# Disk
DISK=$(df / | awk 'NR==2 {print $5}' | sed 's/%//')
if [ "$DISK" -gt 85 ]; then echo "  ⚠️ Disk: ${DISK}%" >> $LOG; docker system prune -f >> $LOG 2>&1; fi

# RAM
RAM=$(free | awk '/Mem:/ {printf "%.0f", $3/$2*100}')
if [ "$RAM" -gt 90 ]; then echo "  ⚠️ RAM: ${RAM}%" >> $LOG; fi
SCRIPT
chmod +x /root/scripts/health-check.sh

echo "→ Creating backup script..."
cat > /root/scripts/full-backup.sh << 'SCRIPT'
#!/bin/bash
set -e
BACKUP_DIR="/root/backups"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p "$BACKUP_DIR"

echo "[$DATE] Backup starting..."

# MySQL (if running)
if docker ps --format '{{.Names}}' | grep -q shared-mysql; then
    docker exec shared-mysql mysqldump -u root -p"${MYSQL_ROOT_PASS:-root}" --all-databases 2>/dev/null | gzip > "$BACKUP_DIR/mysql_$DATE.sql.gz"
    echo "  → MySQL backed up"
fi

# PostgreSQL (if running)
if docker ps --format '{{.Names}}' | grep -q shared-postgres; then
    docker exec shared-postgres pg_dumpall -U admin 2>/dev/null | gzip > "$BACKUP_DIR/postgres_$DATE.sql.gz"
    echo "  → PostgreSQL backed up"
fi

# WireGuard
cp /etc/wireguard/wg0.conf "$BACKUP_DIR/wg0_$DATE.conf" 2>/dev/null
echo "  → WG config backed up"

# Cleanup 30+ days
find "$BACKUP_DIR" -mtime +30 -delete 2>/dev/null

echo "[$DATE] Backup complete! Size: $(du -sh $BACKUP_DIR | awk '{print $1}')"
SCRIPT
chmod +x /root/scripts/full-backup.sh

echo "→ Setting up cron jobs..."
(crontab -l 2>/dev/null | grep -v "wg-monitor\|health-check\|full-backup\|docker-cleanup"; \
 echo "*/5 * * * * /root/scripts/wg-monitor.sh"; \
 echo "*/10 * * * * /root/scripts/health-check.sh"; \
 echo "0 3 * * * /root/scripts/full-backup.sh >> /var/log/skynity/backup.log 2>&1"; \
 echo "0 4 * * 0 docker system prune -af --filter until=168h >> /var/log/skynity/cleanup.log 2>&1" \
) | crontab -

echo -e "${GREEN}  ✅ Phase 5 Complete${NC}"

# ============================================
# DONE!
# ============================================
echo ""
echo -e "${GREEN}"
echo "╔══════════════════════════════════════════════════════╗"
echo "║           🎉 VPS FOUNDATION SETUP COMPLETE!          ║"
echo "╠══════════════════════════════════════════════════════╣"
echo "║                                                      ║"
echo "║  ✅ System updated & hardened                        ║"
echo "║  ✅ Firewall (UFW) configured                       ║"
echo "║  ✅ Fail2Ban active                                  ║"
echo "║  ✅ WireGuard installed & configured                 ║"
echo "║  ✅ Docker network 'shared-services' created         ║"
echo "║  ✅ Auto-backup (daily 3AM)                          ║"
echo "║  ✅ Health monitoring (every 10min)                   ║"
echo "║  ✅ WG auto-recovery (every 5min)                    ║"
echo "║                                                      ║"
echo "╠══════════════════════════════════════════════════════╣"
echo "║  NEXT STEPS:                                         ║"
echo "║                                                      ║"
echo "║  1. Configure MikroTik WireGuard (see guide)         ║"
echo "║  2. Verify tunnel: ping 10.10.10.2                   ║"
echo "║  3. Setup DNS: *.skynity.com → $(curl -s ifconfig.me)  ║"
echo "║  4. Connect GitHub in Dokploy                        ║"
echo "║  5. Deploy your first project! 🚀                    ║"
echo "║                                                      ║"
echo "╠══════════════════════════════════════════════════════╣"
echo "║  IMPORTANT FILES:                                    ║"
echo "║  Keys: /root/configs/wireguard-keys.txt              ║"
echo "║  Scripts: /root/scripts/                             ║"
echo "║  Backups: /root/backups/                             ║"
echo "║  Logs: /var/log/skynity/                             ║"
echo "╚══════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Show WireGuard keys for MikroTik setup
echo ""
echo -e "${CYAN}═══ MikroTik Setup Info ═══${NC}"
echo ""
echo "VPS Public Key (put in MikroTik peer):"
echo -e "${YELLOW}$(cat /etc/wireguard/server_public.key)${NC}"
echo ""
echo "MikroTik Private Key (put in MikroTik interface):"
echo -e "${YELLOW}$(cat /etc/wireguard/mikrotik_private.key)${NC}"
echo ""
echo "VPS IP: $(curl -s ifconfig.me)"
echo "VPS WG IP: 10.10.10.1"
echo "MikroTik WG IP: 10.10.10.2"
echo "WG Port: 51820"
echo ""
echo -e "${GREEN}Save the above info, then configure MikroTik!${NC}"
