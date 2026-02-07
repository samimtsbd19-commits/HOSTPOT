<?php
// Payment টেবিল স্ট্রাকচার - config/payment_db.sql

CREATE TABLE IF NOT EXISTS `payments` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `name` VARCHAR(255),
  `phone` VARCHAR(20),
  `package_id` INT NOT NULL,
  `package_name` VARCHAR(255),
  `amount` DECIMAL(10, 2),
  `currency` VARCHAR(3) DEFAULT 'BDT',
  `payment_status` ENUM('pending', 'completed', 'failed', 'cancelled') DEFAULT 'pending',
  `payment_method` VARCHAR(50),
  `transaction_id` VARCHAR(255),
  `admin_approval` ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  `approved_by` VARCHAR(255),
  `approved_at` DATETIME,
  `voucher_code` VARCHAR(255),
  `voucher_generated_at` DATETIME,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY `email` (`email`),
  KEY `payment_status` (`payment_status`),
  KEY `admin_approval` (`admin_approval`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `packages` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `description` TEXT,
  `validity_days` INT,
  `data_limit_gb` DECIMAL(10, 2),
  `price` DECIMAL(10, 2),
  `currency` VARCHAR(3) DEFAULT 'BDT',
  `status` ENUM('active', 'inactive') DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `notifications` (
  `id` INT PRIMARY KEY AUTO_INCREMENT,
  `type` ENUM('payment_pending', 'voucher_generated', 'payment_failed') DEFAULT 'payment_pending',
  `admin_id` VARCHAR(255),
  `payment_id` INT,
  `message` TEXT,
  `is_read` BOOLEAN DEFAULT FALSE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY `admin_id` (`admin_id`),
  KEY `is_read` (`is_read`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ডিফল্ট প্যাকেজ ডেটা
INSERT INTO `packages` (name, description, validity_days, data_limit_gb, price, currency, status) VALUES
('ব্রোঞ্জ প্যাকেজ', '5 দিনের ইন্টারনেট', 5, 10, 149, 'BDT', 'active'),
('সিলভার প্যাকেজ', '10 দিনের ইন্টারনেট', 10, 25, 299, 'BDT', 'active'),
('গোল্ড প্যাকেজ', '30 দিনের ইন্টারনেট', 30, 100, 999, 'BDT', 'active'),
('প্ল্যাটিনাম প্যাকেজ', '60 দিনের আনলিমিটেড', 60, 999, 1999, 'BDT', 'active');
?>
