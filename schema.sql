-- ============================================
-- SKYNITY Hotspot Database Schema
-- Version: 1.0.0
-- ============================================

CREATE DATABASE IF NOT EXISTS skynity_hotspot
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE skynity_hotspot;

-- ============================================
-- Admin Users
-- ============================================
CREATE TABLE IF NOT EXISTS admins (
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

-- ============================================
-- Bandwidth Profiles
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    speed_limit_up VARCHAR(20) NOT NULL COMMENT 'e.g., 5M',
    speed_limit_down VARCHAR(20) NOT NULL COMMENT 'e.g., 10M',
    shared_users INT DEFAULT 1,
    session_timeout VARCHAR(20) COMMENT 'e.g., 1h, 24h, 7d',
    idle_timeout VARCHAR(20) DEFAULT '15m',
    data_limit BIGINT DEFAULT 0 COMMENT 'bytes, 0=unlimited',
    price DECIMAL(10,2) DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- Hotspot Users
-- ============================================
CREATE TABLE IF NOT EXISTS hotspot_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(100) NOT NULL,
    name VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    mac_address VARCHAR(17),
    ip_address VARCHAR(15),
    profile_id INT,
    status ENUM('active', 'disabled', 'expired') DEFAULT 'active',
    total_upload BIGINT DEFAULT 0,
    total_download BIGINT DEFAULT 0,
    expires_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE SET NULL,
    INDEX idx_status (status),
    INDEX idx_username (username),
    INDEX idx_expires (expires_at)
) ENGINE=InnoDB;

-- ============================================
-- Vouchers
-- ============================================
CREATE TABLE IF NOT EXISTS vouchers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    profile_id INT NOT NULL,
    price DECIMAL(10,2) NOT NULL DEFAULT 0,
    duration_hours INT NOT NULL COMMENT 'Validity in hours',
    status ENUM('unused', 'active', 'used', 'expired') DEFAULT 'unused',
    activated_by INT NULL,
    activated_at DATETIME,
    expires_at DATETIME,
    batch_id VARCHAR(36) COMMENT 'Batch generation group ID',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (profile_id) REFERENCES profiles(id),
    FOREIGN KEY (activated_by) REFERENCES hotspot_users(id) ON DELETE SET NULL,
    INDEX idx_code (code),
    INDEX idx_status (status),
    INDEX idx_batch (batch_id)
) ENGINE=InnoDB;

-- ============================================
-- Payments
-- ============================================
CREATE TABLE IF NOT EXISTS payments (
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

-- ============================================
-- Session Logs
-- ============================================
CREATE TABLE IF NOT EXISTS session_logs (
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

-- ============================================
-- Routers
-- ============================================
CREATE TABLE IF NOT EXISTS routers (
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

-- ============================================
-- System Logs
-- ============================================
CREATE TABLE IF NOT EXISTS system_logs (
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

-- ============================================
-- Settings
-- ============================================
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT,
    category VARCHAR(50) DEFAULT 'general',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- DEFAULT DATA
-- ============================================

-- Default Admin (password: admin123 - CHANGE IMMEDIATELY!)
INSERT INTO admins (username, email, password_hash, role) VALUES
('admin', 'admin@skynity.com', '$2y$12$LJ3m4ys3Gz8y.eMKaEpOke5VQ8E2F5Y0CdG5ep/Y7gkMiZ3MGeOjO', 'superadmin');

-- Default Profiles
INSERT INTO profiles (name, speed_limit_up, speed_limit_down, session_timeout, idle_timeout, price) VALUES
('1-Hour-5M', '5M', '5M', '1h', '15m', 10.00),
('3-Hour-5M', '5M', '5M', '3h', '15m', 25.00),
('Daily-10M', '10M', '10M', '1d', '30m', 50.00),
('Weekly-10M', '10M', '10M', '7d', '1h', 200.00),
('Monthly-20M', '20M', '20M', '30d', '2h', 500.00);

-- Default Settings
INSERT INTO settings (setting_key, setting_value, category) VALUES
('app_name', 'SKYNITY Hotspot', 'general'),
('currency', 'BDT', 'general'),
('currency_symbol', '৳', 'general'),
('voucher_prefix', 'SKY', 'voucher'),
('voucher_code_length', '8', 'voucher'),
('default_idle_timeout', '15m', 'hotspot'),
('timezone', 'Asia/Dhaka', 'general'),
('hotspot_login_url', 'http://hotspot.skynity.com/login', 'hotspot'),
('isp_name', 'Starlink', 'general'),
('max_bandwidth', '100', 'hotspot');
