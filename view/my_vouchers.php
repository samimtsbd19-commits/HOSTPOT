<?php
// view/my_vouchers.php - ইউজার তাদের ভাউচার দেখতে পারে

session_start();
error_reporting(0);

include_once('header_html.php');

// ইউজার ইমেইল থেকে ভাউচার খুঁজুন
$email = $_GET['email'] ?? '';
$voucher_code = $_GET['code'] ?? '';

$user_voucher = null;
$voucher_dir = 'config/vouchers/';

if ($email || $voucher_code) {
    if (is_dir($voucher_dir)) {
        $files = glob($voucher_dir . '*.json');
        
        foreach ($files as $file) {
            $voucher_data = json_decode(file_get_contents($file), true);
            
            if (($email && $voucher_data['email'] === $email) || 
                ($voucher_code && $voucher_data['code'] === $voucher_code)) {
                $user_voucher = $voucher_data;
                break;
            }
        }
    }
}
?>

<div class="container mt-5">
    <div class="row">
        <div class="col-md-8 offset-md-2">
            <?php if ($user_voucher): ?>
                <div class="card shadow-lg border-success">
                    <div class="card-header bg-success text-white">
                        <h4 class="mb-0">🎉 আপনার ভাউচার প্রস্তুত!</h4>
                    </div>
                    <div class="card-body">
                        <div class="alert alert-info">
                            <strong>স্থিতি:</strong> 
                            <?php if ($user_voucher['status'] === 'active'): ?>
                                <span class="badge badge-success">সক্রিয়</span>
                            <?php else: ?>
                                <span class="badge badge-secondary">ব্যবহৃত</span>
                            <?php endif; ?>
                        </div>

                        <div class="voucher-code-box p-4 mb-4 border-2 border-dashed border-success rounded" 
                             style="background-color: #f0f9ff;">
                            <h6 class="text-muted">ভাউচার কোড:</h6>
                            <h2 class="text-success font-weight-bold" id="voucherCode">
                                <?php echo $user_voucher['code']; ?>
                            </h2>
                            <button class="btn btn-sm btn-outline-primary mt-2" 
                                    onclick="copyToClipboard('voucherCode')">
                                📋 কপি করুন
                            </button>
                        </div>

                        <div class="row mb-4">
                            <div class="col-md-6">
                                <div class="card bg-light">
                                    <div class="card-body">
                                        <h6 class="card-title">📦 প্যাকেজ</h6>
                                        <p class="card-text font-weight-bold">
                                            <?php echo $user_voucher['package_name']; ?>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="card bg-light">
                                    <div class="card-body">
                                        <h6 class="card-title">📊 ডেটা লিমিট</h6>
                                        <p class="card-text font-weight-bold">
                                            <?php echo $user_voucher['data_limit']; ?> GB
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="row mb-4">
                            <div class="col-md-6">
                                <div class="card bg-light">
                                    <div class="card-body">
                                        <h6 class="card-title">⏰ ভ্যালিডিটি</h6>
                                        <p class="card-text font-weight-bold">
                                            <?php echo $user_voucher['validity_days']; ?> দিন
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="card bg-light">
                                    <div class="card-body">
                                        <h6 class="card-title">📅 তৈরির তারিখ</h6>
                                        <p class="card-text font-weight-bold">
                                            <?php echo date('d M Y', strtotime($user_voucher['created_at'])); ?>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="alert alert-warning">
                            <strong>ব্যবহারকারীর নাম:</strong> <?php echo $user_voucher['name'] ?? 'নতুন ব্যবহারকারী'; ?><br>
                            <strong>ইমেইল:</strong> <?php echo $user_voucher['email']; ?>
                        </div>

                        <div class="alert alert-info">
                            <h6>📌 কীভাবে ব্যবহার করবেন:</h6>
                            <ol>
                                <li><strong>নতুন অ্যাকাউন্ট তৈরি করুন</strong> - এই ভাউচার কোড আপনার ইউজারনেম হবে</li>
                                <li><strong>পাসওয়ার্ড সেট করুন</strong> - নিরাপদ পাসওয়ার্ড তৈরি করুন</li>
                                <li><strong>লগইন করুন</strong> - আপনার বিবরণ দিয়ে লগইন করুন</li>
                                <li><strong>ইন্টারনেট ব্যবহার করুন</strong> - আপনার প্যাকেজ অনুযায়ী ডেটা ব্যবহার করুন</li>
                            </ol>
                        </div>

                        <a href="./?login" class="btn btn-primary btn-lg btn-block mt-4">
                            🔐 এখনই লগইন করুন
                        </a>
                    </div>
                </div>
            <?php else: ?>
                <div class="alert alert-warning text-center">
                    <h4>❌ ভাউচার পাওয়া যায়নি</h4>
                    <p>দয়া করে আপনার ইমেইল বা ভাউচার কোড যাচাই করুন।</p>
                    <a href="./?buy" class="btn btn-primary mt-3">প্যাকেজ কিনুন</a>
                </div>
            <?php endif; ?>
        </div>
    </div>
</div>

<script>
function copyToClipboard(elementId) {
    const text = document.getElementById(elementId).textContent;
    navigator.clipboard.writeText(text).then(function() {
        alert('ভাউচার কপি হয়েছে!');
    }, function(err) {
        console.error('কপি ব্যর্থ:', err);
    });
}
</script>

<?php include_once('footer_html.php'); ?>
