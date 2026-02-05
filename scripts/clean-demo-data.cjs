#!/usr/bin/env node

/**
 * SKYNITY Hotspot Manager - Demo Data Cleaner
 * 
 * This script cleans all demo data and prepares the application for VPS deployment
 * Run with: node scripts/clean-demo-data.cjs
 */

const fs = require('fs');
const path = require('path');

console.log('🧹 SKYNITY Hotspot Manager - Cleaning Demo Data for VPS Deployment\n');

// Clear any demo files
const demoFiles = [
  'test-mikrotik-user.md',
  'test-setup.md', 
  'test-user-script.js'
];

console.log('🗂️  Removing demo test files...');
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

console.log('\n✅ Demo data cleanup completed successfully!');
console.log('\n📋 Next Steps:');
console.log('1. Review and update .env.production with your actual values');
console.log('2. Test the application locally: npm run build && npm run preview');
console.log('3. Deploy to VPS using your preferred deployment method');
console.log('4. Configure your domain and SSL certificate');
console.log('5. Test all integrations (MikroTik, Starlink, Payment, etc.)');

console.log('\n🎯 Your SKYNITY Hotspot Manager is now ready for VPS deployment!');
