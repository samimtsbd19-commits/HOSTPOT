# ============================================
# SKYNITY — MikroTik WireGuard Setup Script
# ============================================
# 
# INSTRUCTIONS:
# 1. Open WinBox → Connect to your MikroTik Router
# 2. Go to: System → Terminal
# 3. Paste this ENTIRE script
# 4. Replace the placeholder values BEFORE pasting:
#    - MIKROTIK_PRIVATE_KEY → from /root/configs/wireguard-keys.txt
#    - VPS_PUBLIC_KEY       → from /root/configs/wireguard-keys.txt
#    - VPS_IP               → 46.202.166.89 (or your VPS IP)
#    - API_PASSWORD          → your strong password
#
# ============================================

# === 1. Create WireGuard Interface ===
/interface wireguard
add listen-port=51820 mtu=1420 name=wireguard-vps private-key="MIKROTIK_PRIVATE_KEY"

# === 2. Add VPS as Peer ===
/interface wireguard peers
add allowed-address=10.10.10.0/24 \
    endpoint-address=VPS_IP \
    endpoint-port=51820 \
    interface=wireguard-vps \
    persistent-keepalive=25 \
    public-key="VPS_PUBLIC_KEY"

# === 3. Assign IP to WireGuard ===
/ip address
add address=10.10.10.2/24 interface=wireguard-vps comment="WireGuard VPS Tunnel"

# === 4. Route ===
/ip route
add dst-address=10.10.10.0/24 gateway=wireguard-vps comment="VPS WireGuard Route"

# === 5. Firewall — Allow WireGuard ===
/ip firewall filter
add chain=input action=accept protocol=udp dst-port=51820 comment="Allow WireGuard UDP"
add chain=forward action=accept in-interface=wireguard-vps comment="WG Forward In"
add chain=forward action=accept out-interface=wireguard-vps comment="WG Forward Out"

# === 6. Firewall — Allow VPS to access API ===
/ip firewall filter
add chain=input action=accept src-address=10.10.10.1 protocol=tcp dst-port=8728 comment="VPS→MikroTik API"
add chain=input action=accept src-address=10.10.10.1 protocol=tcp dst-port=8729 comment="VPS→MikroTik API-SSL"

# === 7. NAT for WireGuard ===
/ip firewall nat
add chain=srcnat out-interface=wireguard-vps action=masquerade comment="WG VPS NAT"

# === 8. Create Dedicated API User ===
/user group
add name=skynity-api policy=read,write,api,!ftp,!ssh,!telnet,!winbox,!web,!reboot,!policy,!sensitive

/user
add name=skynity-api password=API_PASSWORD group=skynity-api comment="SKYNITY VPS API Access"

# Restrict to VPS IP only
/user set [find name=skynity-api] address=10.10.10.1/32

# === 9. Enable API Service (restricted to WireGuard) ===
/ip service
set api address=10.10.10.0/24 disabled=no
set api-ssl address=10.10.10.0/24 disabled=no

# === 10. Verify ===
:put "=== WireGuard Status ==="
/interface wireguard print
/interface wireguard peers print

:put ""
:put "=== Testing tunnel ==="
/ping 10.10.10.1 count=3

:put ""
:put "=== Setup Complete! ==="
:put "If ping succeeds, your VPS↔MikroTik tunnel is working!"
