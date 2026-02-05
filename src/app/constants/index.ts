/**
 * Application Constants
 * Centralized configuration for packages, router defaults, and API constants
 */

// ===== MIKROTIK ROUTER DEFAULTS =====
export const ROUTER_DEFAULTS = {
  host: process.env.VITE_MIKROTIK_HOST || '192.168.88.1',
  port: parseInt(process.env.VITE_MIKROTIK_PORT || '8728'),
  username: process.env.VITE_MIKROTIK_USERNAME || '',
  password: process.env.VITE_MIKROTIK_PASSWORD || '',
  defaultIdentity: 'MikroTik',
  defaultModel: 'RouterOS',
  apiTimeout: 30000, // 30 seconds
}

// ===== PACKAGE DEFINITIONS =====
export const PACKAGES = [
  {
    id: '15d',
    name: '15 Days Package',
    duration: 15,
    price: 50,
    dataLimit: '50GB',
    dataLimitMB: 50 * 1024,
    speedLimit: '10Mbps',
    speedLimitKbps: 10 * 1024,
    profile: '15d',
    description: 'Perfect for short-term users',
    popular: false,
  },
  {
    id: '20d',
    name: '20 Days Package',
    duration: 20,
    price: 65,
    dataLimit: '70GB',
    dataLimitMB: 70 * 1024,
    speedLimit: '15Mbps',
    speedLimitKbps: 15 * 1024,
    profile: '20d',
    description: 'Best value package',
    popular: true,
  },
  {
    id: '30d',
    name: '30 Days Package',
    duration: 30,
    price: 100,
    dataLimit: '100GB',
    dataLimitMB: 100 * 1024,
    speedLimit: '20Mbps',
    speedLimitKbps: 20 * 1024,
    profile: '30d',
    description: 'Premium monthly subscription',
    popular: false,
  },
  {
    id: 'trial',
    name: 'Trial Package',
    duration: 1,
    price: 0,
    dataLimit: '500MB',
    dataLimitMB: 500,
    speedLimit: '5Mbps',
    speedLimitKbps: 5 * 1024,
    profile: 'trial',
    description: 'Free trial for new users',
    popular: false,
  },
]

// ===== PAYMENT PACKAGES =====
export const PAYMENT_PACKAGES = [
  {
    id: 'basic',
    name: 'Basic',
    duration: '15 days',
    durationDays: 15,
    price: 5,
    currency: 'USD',
    features: ['15 Days Access', 'Unlimited Data', 'Email Support'],
  },
  {
    id: 'standard',
    name: 'Standard',
    duration: '30 days',
    durationDays: 30,
    price: 10,
    currency: 'USD',
    popular: true,
    features: ['30 Days Access', 'Unlimited Data', 'Priority Support', 'Multiple Devices'],
  },
  {
    id: 'premium',
    name: 'Premium',
    duration: '60 days',
    durationDays: 60,
    price: 20,
    currency: 'USD',
    features: ['60 Days Access', 'Unlimited Data', '24/7 Support', 'VPN Access', 'Ad-Free'],
  },
]

// ===== PAYMENT PROVIDERS =====
export const PAYMENT_PROVIDERS = [
  {
    id: 'stripe',
    name: 'Stripe',
    enabled: true,
    icon: 'stripe',
    currencies: ['USD', 'EUR', 'GBP'],
  },
  {
    id: 'paypal',
    name: 'PayPal',
    enabled: true,
    icon: 'paypal',
    currencies: ['USD', 'EUR', 'GBP'],
  },
  {
    id: 'bkash',
    name: 'bKash',
    enabled: true,
    icon: 'bkash',
    currencies: ['BDT'],
  },
]

// ===== CONNECTION TEST SETTINGS =====
export const CONNECTION_TEST = {
  timeout: 10000, // 10 seconds
  retries: 3,
  retryDelay: 1000, // 1 second
}

// ===== AUTO-REFRESH INTERVALS =====
export const AUTO_REFRESH_INTERVALS = {
  dashboardStats: 30000, // 30 seconds
  activeSessions: 15000, // 15 seconds
  trafficData: 45000, // 45 seconds
  userList: 60000, // 1 minute
  notifications: 5000, // 5 seconds
}

// ===== PAGINATION SETTINGS =====
export const PAGINATION = {
  defaultPageSize: 10,
  pageSizeOptions: [5, 10, 25, 50, 100],
}

// ===== NOTIFICATION SETTINGS =====
export const NOTIFICATION_TYPES = {
  success: 'success',
  error: 'error',
  warning: 'warning',
  info: 'info',
}

export const NOTIFICATION_DURATION = {
  short: 3000, // 3 seconds
  medium: 5000, // 5 seconds
  long: 8000, // 8 seconds
  persistent: null, // until dismissed
}

// ===== THEME SETTINGS =====
export const THEME = {
  colors: {
    primary: '#3b82f6',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#06b6d4',
  },
  darkMode: true,
}

// ===== API ENDPOINTS =====
export const API_ENDPOINTS = {
  // MikroTik API
  routerStats: '/api/router/stats',
  users: '/api/users',
  sessions: '/api/sessions',
  vouchers: '/api/vouchers',
  traffic: '/api/traffic',

  // External APIs
  starlink: '/api/integrations/starlink',
  wireguard: '/api/integrations/wireguard',
  vps: '/api/integrations/vps',
}

// ===== FEATURE FLAGS =====
export const FEATURES = {
  demoMode: false,
  debugMode: process.env.NODE_ENV === 'development',
  autoBackup: true,
  notifications: true,
  darkMode: true,
  multiLanguage: false,
}

// ===== INTEGRATIONS =====
export const INTEGRATIONS = {
  starlink: {
    enabled: true,
    apiKey: process.env.VITE_STARLINK_API_KEY || '',
  },
  wireguard: {
    enabled: true,
    configPath: '/var/lib/wireguard',
  },
  vps: {
    enabled: true,
    providers: ['digitalocean', 'aws', 'vultr', 'linode'],
    defaultProvider: 'digitalocean',
  },
}

// ===== VALIDATION RULES =====
export const VALIDATION_RULES = {
  username: {
    minLength: 3,
    maxLength: 32,
    pattern: /^[a-zA-Z0-9_-]+$/,
  },
  password: {
    minLength: 6,
    maxLength: 128,
  },
  ipAddress: {
    pattern: /^(\d{1,3}\.){3}\d{1,3}$/,
  },
  macAddress: {
    pattern: /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/,
  },
}

// ===== DATABASE SETTINGS =====
export const DATABASE = {
  type: process.env.VITE_DB_TYPE || 'localStorage',
  version: '1.0.0',
  clearOnStart: false,
  autoBackup: true,
  backupInterval: 3600000, // 1 hour
}

// ===== DEFAULT ROUTER IDENTITY =====
export const DEFAULT_ROUTER_IDENTITY = {
  name: 'MikroTik Router',
  model: 'RouterOS',
  version: '7.8',
  serialNumber: 'XXXXXXXX',
  uptime: '0d 00:00:00',
}

// ===== COLORS FOR CHARTS =====
export const CHART_COLORS = {
  primary: '#3b82f6',
  secondary: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#06b6d4',
  palette: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'],
}

// ===== EMPTY STATES =====
export const EMPTY_STATES = {
  noUsers: {
    title: 'No Users',
    message: 'No active users found. Create a new user to get started.',
  },
  noSessions: {
    title: 'No Active Sessions',
    message: 'No users are currently connected to the hotspot.',
  },
  noVouchers: {
    title: 'No Vouchers',
    message: 'Generate vouchers to provide access to your hotspot.',
  },
  noPackages: {
    title: 'No Packages',
    message: 'Create packages to offer different subscription plans.',
  },
}
