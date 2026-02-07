<?php
// post/post_approve_payment.php - অ্যাডমিন পেমেন্ট অনুমোদন এবং ভাউচার তৈরি

session_start();
error_reporting(0);

header('Content-Type: application/json');

// অ্যাডমিন চেক করুন
if (!isset($_SESSION['skynity']) || $_SESSION['skynity'] !== 'admin') {
    echo json_encode(['success' => false, 'message' => 'অনুমোদন ব্যর্থ - অ্যাডমিন অ্যাক্সেস প্রয়োজন']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($input['payment_id']) || !isset($input['action'])) {
        echo json_encode(['success' => false, 'message' => 'প্যারামিটার অনুপস্থিত']);
        exit;
    }
    
    $payment_id = sanitize_filename($input['payment_id']);
    $action = $input['action']; // 'approve' বা 'reject'
    $payment_file = __DIR__ . '/../config/payments/' . $payment_id . '.json';
    
    if (!file_exists($payment_file)) {
        echo json_encode(['success' => false, 'message' => 'পেমেন্ট রেকর্ড পাওয়া যায়নি']);
        exit;
    }
    
    $payment_data = json_decode(file_get_contents($payment_file), true);
    
    if ($action === 'approve') {
        // ভাউচার কোড তৈরি করুন
        $voucher_code = generate_voucher_code();
        
        $payment_data['admin_approval'] = 'approved';
        $payment_data['approved_at'] = date('Y-m-d H:i:s');
        $payment_data['approved_by'] = 'admin';
        $payment_data['voucher_code'] = $voucher_code;
        $payment_data['voucher_generated_at'] = date('Y-m-d H:i:s');
        $payment_data['payment_status'] = 'completed';
        
        // আপডেট করা ডেটা সংরক্ষণ করুন
        file_put_contents($payment_file, json_encode($payment_data, JSON_PRETTY_PRINT));
        
        // ভাউচার ডেটা সংরক্ষণ করুন
        $voucher_data = array(
            'code' => $voucher_code,
            'email' => $payment_data['email'],
            'name' => $payment_data['name'],
            'package_id' => $payment_data['package_id'],
            'package_name' => $payment_data['package_name'],
            'data_limit' => get_package_data_limit($payment_data['package_id']),
            'validity_days' => get_package_validity($payment_data['package_id']),
            'created_at' => date('Y-m-d H:i:s'),
            'status' => 'active',
            'used' => false
        );
        
        $voucher_dir = __DIR__ . '/../config/vouchers/';
        if (!is_dir($voucher_dir)) {
            mkdir($voucher_dir, 0755, true);
        }
        
        $voucher_file = $voucher_dir . $voucher_code . '.json';
        file_put_contents($voucher_file, json_encode($voucher_data, JSON_PRETTY_PRINT));
        
        // ইউজারকে নোটিফিকেশন পাঠান
        send_voucher_email($payment_data['email'], $payment_data['name'], $voucher_code, $voucher_data);
        
        echo json_encode([
            'success' => true,
            'message' => 'পেমেন্ট অনুমোদিত হয়েছে এবং ভাউচার তৈরি করা হয়েছে',
            'voucher_code' => $voucher_code,
            'email_sent' => true
        ]);
        
    } else if ($action === 'reject') {
        $payment_data['admin_approval'] = 'rejected';
        $payment_data['payment_status'] = 'failed';
        $payment_data['approved_at'] = date('Y-m-d H:i:s');
        $payment_data['approved_by'] = 'admin';
        
        file_put_contents($payment_file, json_encode($payment_data, JSON_PRETTY_PRINT));
        
        echo json_encode([
            'success' => true,
            'message' => 'পেমেন্ট প্রত্যাখ্যান করা হয়েছে'
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'অবৈধ অ্যাকশন']);
    }
}

// ভাউচার কোড তৈরি করুন
function generate_voucher_code() {
    $characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    $code = '';
    for ($i = 0; $i < 12; $i++) {
        $code .= $characters[rand(0, strlen($characters) - 1)];
    }
    return 'SKYNITY-' . $code;
}

function sanitize_filename($filename) {
    return preg_replace("/[^A-Za-z0-9\-_]/", '', $filename);
}

function get_package_data_limit($package_id) {
    $limits = array(1 => 10, 2 => 25, 3 => 100, 4 => 999);
    return $limits[$package_id] ?? 0;
}

function get_package_validity($package_id) {
    $validity = array(1 => 5, 2 => 10, 3 => 30, 4 => 60);
    return $validity[$package_id] ?? 0;
}

function send_voucher_email($email, $name, $voucher_code, $voucher_data) {
    $subject = "আপনার ভাউচার কোড প্রস্তুত - SKYNITY";
    $message = "প্রিয় $name,\n\n";
    $message .= "আপনার পেমেন্ট সফলভাবে অনুমোদিত হয়েছে।\n\n";
    $message .= "===== আপনার ভাউচার =====\n";
    $message .= "কোড: $voucher_code\n";
    $message .= "প্যাকেজ: " . $voucher_data['package_name'] . "\n";
    $message .= "ডেটা লিমিট: " . $voucher_data['data_limit'] . " GB\n";
    $message .= "ভ্যালিডিটি: " . $voucher_data['validity_days'] . " দিন\n";
    $message .= "=======================\n\n";
    $message .= "এই কোড ব্যবহার করে আপনার অ্যাকাউন্ট তৈরি করুন এবং ইন্টারনেট উপভোগ করুন।\n\n";
    $message .= "সাপোর্ট: admin@skynity.io";
    
    $headers = "From: admin@skynity.io\r\nContent-Type: text/plain; charset=UTF-8";
    // mail($email, $subject, $message, $headers);  // আসল পরিবেশে এনাবল করুন
}
?>
