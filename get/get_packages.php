<?php
// get/get_packages.php - সকল প্যাকেজ লিস্ট

session_start();
error_reporting(0);

// ডাটাবেস সংযোগ (যদি থাকে)
// আপাতত ফাইল-ভিত্তিক সিস্টেম ব্যবহার করব

$packages = array(
    array(
        'id' => 1,
        'name' => 'ব্রোঞ্জ প্যাকেজ',
        'description' => '5 দিনের ইন্টারনেট প্যাকেজ',
        'validity_days' => 5,
        'data_limit_gb' => 10,
        'price' => 149,
        'currency' => 'BDT',
        'features' => array(
            '10 GB ডেটা',
            '5 দিন ভ্যালিডিটি',
            'যেকোনো সময় বাতিল করুন'
        )
    ),
    array(
        'id' => 2,
        'name' => 'সিলভার প্যাকেজ',
        'description' => '10 দিনের ইন্টারনেট প্যাকেজ',
        'validity_days' => 10,
        'data_limit_gb' => 25,
        'price' => 299,
        'currency' => 'BDT',
        'features' => array(
            '25 GB ডেটা',
            '10 দিন ভ্যালিডিটি',
            'প্রাধান্য সাপোর্ট'
        )
    ),
    array(
        'id' => 3,
        'name' => 'গোল্ড প্যাকেজ',
        'description' => '30 দিনের ইন্টারনেট প্যাকেজ',
        'validity_days' => 30,
        'data_limit_gb' => 100,
        'price' => 999,
        'currency' => 'BDT',
        'features' => array(
            '100 GB ডেটা',
            '30 দিন ভ্যালিডিটি',
            '24/7 সাপোর্ট'
        )
    ),
    array(
        'id' => 4,
        'name' => 'প্ল্যাটিনাম প্যাকেজ',
        'description' => '60 দিনের আনলিমিটেড ডেটা',
        'validity_days' => 60,
        'data_limit_gb' => 999,
        'price' => 1999,
        'currency' => 'BDT',
        'features' => array(
            'আনলিমিটেড ডেটা',
            '60 দিন ভ্যালিডিটি',
            'প্রিমিয়াম সাপোর্ট'
        )
    )
);

header('Content-Type: application/json');
echo json_encode($packages);
?>
