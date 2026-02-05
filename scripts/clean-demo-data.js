#!/usr/bin/env node

/**
 * SKYNITY Hotspot Manager - Demo Data Cleaner
 * 
 * This script cleans all demo data and prepares the application for VPS deployment
 * Run with: node scripts/clean-demo-data.js
 */

const fs = require('fs');
const path = require('path');

console.log('🧹 SKYNITY Hotspot Manager - Cleaning Demo Data for VPS Deployment\n');

// Clear all localStorage data items
const localStorageKeys = [
  'hotspotUsers',
  'activeSessions', 
  'generatedVouchers',
  'portalSettings',
  'demoUsers',
  'demoVouchers',
  'demoSessions',
  'routerConfig',
  'appSettings'
];

// Clear demo data from localStorage simulation
console.log('📦 Clearing localStorage demo data...');
localStorageKeys.forEach(key => {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(key);
    console.log(`  ✓ Removed ${key}`);
  }
});

// Clear any demo files
const demoFiles = [
  'test-mikrotik-user.md',
  'test-setup.md', 
  'test-user-script.js'
];

console.log('\n🗂️  Removing demo test files...');
demoFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`  ✓ Removed ${file}`);
  }
});

// Create production configuration
console.log('\n⚙️  Creating production configuration...');
const prodConfig = {
  mikrotik: {
    host: process.env.MIKROTIK_HOST || '192.168.88.1',
    username: process.env.MIKROTIK_USERNAME || 'admin',
    password: process.env.MIKROTIK_PASSWORD || '',
    port: parseInt(process.env.MIKROTIK_PORT) || 8728
  },
  database: {
    type: 'production',
    clearOnStart: true
  },
  features: {
    demoMode: false,
    debugMode: false,
    autoBackup: true,
    notifications: true
  },
  payment: {
    enabled: true,
    freeTrialDays: 7,
    providers: ['stripe', 'paypal', 'bkash']
  },
  integrations: {
    starlink: {
      enabled: true,
      apiKey: process.env.STARLINK_API_KEY || ''
    },
    wireguard: {
      enabled: true,
      configPath: '/etc/wireguard/'
    },
    vps: {
      enabled: true,
      provider: 'digitalocean',
      region: 'sgp1'
    }
  }
};

const configPath = path.join(__dirname, '..', 'src', 'config', 'production.json');
fs.mkdirSync(path.dirname(configPath), { recursive: true });
fs.writeFileSync(configPath, JSON.stringify(prodConfig, null, 2));
console.log(`  ✓ Created production config at ${configPath}`);

// Update MikroTik service for production
console.log('\n🔧 Updating MikroTik service for production...');
const mikrotikServicePath = path.join(__dirname, '..', 'src', 'app', 'services', 'mikrotik.ts');
let mikrotikService = fs.readFileSync(mikrotikServicePath, 'utf8');

// Remove demo user generation
mikrotikService = mikrotikService.replace(
  /\/\/ Return default demo users if no stored data[\s\S]*?return defaultUsers;/,
  `// Production mode - no default users
    return [];`
);

// Remove demo sessions
mikrotikService = mikrotikService.replace(
  /\/\/ Return default demo sessions[\s\S]*?return defaultSessions;/,
  `// Production mode - no default sessions
    return [];`
);

// Update default config for production
mikrotikService = mikrotikService.replace(
  /const defaultConfig: MikroTikConfig = {[\s\S]*?};/,
  `const defaultConfig: MikroTikConfig = {
  host: process.env.MIKROTIK_HOST || '192.168.88.1',
  username: process.env.MIKROTIK_USERNAME || 'admin',
  password: process.env.MIKROTIK_PASSWORD || '',
  port: parseInt(process.env.MIKROTIK_PORT) || 8728
};`
);

fs.writeFileSync(mikrotikServicePath, mikrotikService);
console.log('  ✓ Updated MikroTik service for production');

// Create environment file template
console.log('\n📝 Creating environment file template...');
const envTemplate = `# SKYNITY Hotspot Manager - Production Environment Variables

# MikroTik Router Configuration
MIKROTIK_HOST=192.168.88.1
MIKROTIK_USERNAME=admin
MIKROTIK_PASSWORD=your_router_password
MIKROTIK_PORT=8728

# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/skynity_db

# Payment Integration
STRIPE_PUBLIC_KEY=pk_live_your_stripe_public_key
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret

# Starlink Integration
STARLINK_API_KEY=your_starlink_api_key

# VPS Configuration
VPS_PROVIDER=digitalocean
VPS_API_KEY=your_vps_api_key
VPS_REGION=sgp1

# Security
JWT_SECRET=your_jwt_secret_key_here
ENCRYPTION_KEY=your_32_character_encryption_key

# Application Settings
NODE_ENV=production
PORT=3000
DOMAIN=your-domain.com
SSL_ENABLED=true
`;

const envPath = path.join(__dirname, '..', '.env.production');
fs.writeFileSync(envPath, envTemplate);
console.log(`  ✓ Created .env.production file`);

// Create deployment script
console.log('\n🚀 Creating VPS deployment script...');
const deployScript = `#!/bin/bash

# SKYNITY Hotspot Manager - VPS Deployment Script

echo "🚀 Deploying SKYNITY Hotspot Manager to VPS..."

# Update system
sudo apt update && sudo apt upgrade -y

# Install dependencies
sudo apt install -y nginx certbot python3-certbot-nginx postgresql postgresql-contrib

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Setup database
sudo -u postgres createdb skynity_db

# Clone and setup application
cd /var/www/
sudo git clone <your-repo-url> skynity-hotspot
cd skynity-hotspot
sudo chown -R $USER:$USER .

# Install dependencies
npm ci --production

# Setup environment
cp .env.production .env
# Edit .env with your actual values

# Build application
npm run build

# Setup PM2
pm2 start ecosystem.config.js
pm2 startup
pm2 save

# Setup Nginx
sudo cp deployment/nginx.conf /etc/nginx/sites-available/skynity-hotspot
sudo ln -s /etc/nginx/sites-available/skynity-hotspot /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Setup SSL
sudo certbot --nginx -d your-domain.com

echo "✅ Deployment complete!"
echo "🌐 Your application is now running at https://your-domain.com"
`;

const deployScriptPath = path.join(__dirname, '..', 'scripts', 'deploy-vps.sh');
fs.writeFileSync(deployScriptPath, deployScript);
fs.chmodSync(deployScriptPath, '755');
console.log(`  ✓ Created deployment script at ${deployScriptPath}`);

// Create PM2 ecosystem file
console.log('\n📊 Creating PM2 ecosystem configuration...');
const ecosystemConfig = {
  apps: [{
    name: 'skynity-hotspot',
    script: 'dist/main.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: 'logs/err.log',
    out_file: 'logs/out.log',
    log_file: 'logs/combined.log',
    time: true,
    max_memory_restart: '1G',
    node_args: '--max-old-space-size=1024'
  }]
};

const ecosystemPath = path.join(__dirname, '..', 'ecosystem.config.js');
fs.writeFileSync(ecosystemPath, `module.exports = ${JSON.stringify(ecosystemConfig, null, 2)};`);
console.log(`  ✓ Created ecosystem.config.js`);

console.log('\n✅ Demo data cleanup completed successfully!');
console.log('\n📋 Next Steps:');
console.log('1. Review and update .env.production with your actual values');
console.log('2. Test the application locally: npm run build && npm run preview');
console.log('3. Deploy to VPS using: ./scripts/deploy-vps.sh');
console.log('4. Configure your domain and SSL certificate');
console.log('5. Test all integrations (MikroTik, Starlink, Payment, etc.)');

console.log('\n🎯 Your SKYNITY Hotspot Manager is now ready for VPS deployment!');
