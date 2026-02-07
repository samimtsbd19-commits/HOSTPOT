<?php
// post/post_payment_request.php - পেমেন্ট রিকোয়েস্ট সাবমিট

session_start();
error_reporting(0);

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // ভ্যালিডেশন
    if (!isset($input['email']) || !isset($input['package_id']) || !isset($input['name'])) {
        echo json_encode(['success' => false, 'message' => 'সকল ফিল্ড প্রয়োজন']);
        exit;
    }
    
    $email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
    $name = htmlspecialchars($input['name']);
    $phone = htmlspecialchars($input['phone'] ?? '');
    $package_id = intval($input['package_id']);
    $payment_method = htmlspecialchars($input['payment_method'] ?? 'card');
    
    // ইমেইল ভ্যালিডেট করুন
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'ইমেইল সঠিক নয়']);
        exit;
    }
    
    // প্যাকেজ তথ্য
    $packages = array(
        1 => ['name' => 'ব্রোঞ্জ প্যাকেজ', 'price' => 149, 'validity' => 5],
        2 => ['name' => 'সিলভার প্যাকেজ', 'price' => 299, 'validity' => 10],
        3 => ['name' => 'গোল্ড প্যাকেজ', 'price' => 999, 'validity' => 30],
        4 => ['name' => 'প্ল্যাটিনাম প্যাকেজ', 'price' => 1999, 'validity' => 60]
    );
    
    if (!isset($packages[$package_id])) {
        echo json_encode(['success' => false, 'message' => 'প্যাকেজ পাওয়া যায়নি']);
        exit;
    }
    
    $package_info = $packages[$package_id];
    
    // পেমেন্ট রেকর্ড সংরক্ষণ করুন (JSON ডাটাবেস হিসেবে)
    $payment_id = 'PAY-' . time() . '-' . rand(1000, 9999);
    $payment_dir = __DIR__ . '/../config/payments/';
    
    if (!is_dir($payment_dir)) {
        mkdir($payment_dir, 0755, true);
    }
    
    $payment_data = array(
        'id' => $payment_id,
        'email' => $email,
        'name' => $name,
        'phone' => $phone,
        'package_id' => $package_id,
        'package_name' => $package_info['name'],
        'amount' => $package_info['price'],
        'currency' => 'BDT',
        'payment_method' => $payment_method,
        'payment_status' => 'pending',
        'admin_approval' => 'pending',
        'created_at' => date('Y-m-d H:i:s'),
        'transaction_id' => 'TXN-' . time()
    );
    
    $payment_file = $payment_dir . $payment_id . '.json';
    file_put_contents($payment_file, json_encode($payment_data, JSON_PRETTY_PRINT));
    
    // অ্যাডমিনকে নোটিফিকেশন পাঠান
    $notification = array(
        'id' => 'NOTIF-' . time(),
        'type' => 'payment_pending',
        'payment_id' => $payment_id,
        'email' => $email,
        'name' => $name,
        'package' => $package_info['name'],
        'amount' => $package_info['price'],
        'message' => "$name ($email) এর জন্য $package_info['price'] টাকার পেমেন্ট অনুমোদনের অপেক্ষায়",
        'is_read' => false,
        'created_at' => date('Y-m-d H:i:s')
    );
    
    $notif_dir = __DIR__ . '/../config/notifications/';
    if (!is_dir($notif_dir)) {
        mkdir($notif_dir, 0755, true);
    }
    
    $notif_file = $notif_dir . 'NOTIF-' . time() . '.json';
    file_put_contents($notif_file, json_encode($notification, JSON_PRETTY_PRINT));
    
    // ইমেইল নোটিফিকেশন পাঠান (অপশনাল)
    $to = $email;
    $subject = "পেমেন্ট রিকোয়েস্ট - SKYNITY";
    $message = "আপনার পেমেন্ট রিকোয়েস্ট সফলভাবে জমা হয়েছে।\n\n";
    $message .= "প্যাকেজ: " . $package_info['name'] . "\n";
    $message .= "মূল্য: " . $package_info['price'] . " টাকা\n";
    $message .= "ট্রানজেকশন ID: " . $payment_data['transaction_id'] . "\n\n";
    $message .= "অ্যাডমিন শীঘ্রই আপনার অনুমোদন করবেন এবং আমরা আপনার ভাউচার পাঠাব।";
    
    $headers = "From: admin@skynity.io\r\nContent-Type: text/plain; charset=UTF-8";
    // mail($to, $subject, $message, $headers);  // আসল পরিবেশে এনাবল করুন
    
    echo json_encode([
        'success' => true,
        'message' => 'পেমেন্ট রিকোয়েস্ট সফলভাবে জমা হয়েছে',
        'payment_id' => $payment_id,
        'transaction_id' => $payment_data['transaction_id'],
        'status' => 'pending_approval'
    ]);
}
?>
