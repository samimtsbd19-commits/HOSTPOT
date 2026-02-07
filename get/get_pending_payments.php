<?php
// get/get_pending_payments.php - অ্যাডমিনের জন্য পেন্ডিং পেমেন্ট লিস্ট

session_start();
error_reporting(0);

header('Content-Type: application/json');

$payment_dir = __DIR__ . '/../config/payments/';
$pending_payments = array();

if (is_dir($payment_dir)) {
    $files = glob($payment_dir . '*.json');
    
    foreach ($files as $file) {
        $payment_data = json_decode(file_get_contents($file), true);
        
        if ($payment_data['admin_approval'] === 'pending') {
            $pending_payments[] = $payment_data;
        }
    }
}

// সর্বশেষ প্রথমে সাজান
usort($pending_payments, function($a, $b) {
    return strtotime($b['created_at']) - strtotime($a['created_at']);
});

echo json_encode([
    'success' => true,
    'count' => count($pending_payments),
    'payments' => $pending_payments
]);
?>
