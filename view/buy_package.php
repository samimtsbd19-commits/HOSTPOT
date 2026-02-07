<?php
// view/buy_package.php - ইউজার প্যাকেজ কিনতে পারবে

session_start();
error_reporting(0);

include_once('header_html.php');
?>

<div class="container-fluid mt-5 mb-5">
    <div class="row">
        <div class="col-12">
            <h2 class="mb-4 text-center">
                <i class="fas fa-shopping-cart"></i> ইন্টারনেট প্যাকেজ কিনুন
            </h2>
        </div>
    </div>

    <!-- প্যাকেজ কার্ড -->
    <div class="row" id="packagesContainer">
        <!-- JavaScript দ্বারা লোড করা হবে -->
    </div>

    <!-- পেমেন্ট ফর্ম মডাল -->
    <div class="modal fade" id="paymentModal" tabindex="-1" role="dialog">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">পেমেন্ট তথ্য</h5>
                    <button type="button" class="close" data-dismiss="modal">
                        <span>&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <form id="paymentForm">
                        <div class="form-group">
                            <label>পূর্ণ নাম *</label>
                            <input type="text" class="form-control" id="fullName" required>
                        </div>

                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>ইমেইল *</label>
                                    <input type="email" class="form-control" id="email" required>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>ফোন নম্বর</label>
                                    <input type="tel" class="form-control" id="phone" placeholder="01XXXXXXXXX">
                                </div>
                            </div>
                        </div>

                        <div class="form-group">
                            <label>পেমেন্ট পদ্ধতি *</label>
                            <select class="form-control" id="paymentMethod">
                                <option value="bkash">bKash</option>
                                <option value="nagad">Nagad</option>
                                <option value="rocket">Rocket</option>
                                <option value="card">ডেবিট/ক্রেডিট কার্ড</option>
                                <option value="bank">ব্যাংক ট্রান্সফার</option>
                            </select>
                        </div>

                        <div class="alert alert-info" id="packageSummary">
                            <!-- প্যাকেজ তথ্য এখানে দেখাবে -->
                        </div>

                        <div class="form-check mb-3">
                            <input type="checkbox" class="form-check-input" id="agreeTerms" required>
                            <label class="form-check-label" for="agreeTerms">
                                আমি শর্তাবলী এবং গোপনীয়তা নীতি মেনে চলি
                            </label>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">বাতিল</button>
                    <button type="button" class="btn btn-primary" onclick="submitPayment()">
                        <i class="fas fa-credit-card"></i> পেমেন্ট জমা দিন
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- সাফল্য মডাল -->
    <div class="modal fade" id="successModal" tabindex="-1" role="dialog">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-body text-center py-5">
                    <h1 class="text-success mb-3">✅ সাফল্য!</h1>
                    <h5>আপনার পেমেন্ট রিকোয়েস্ট জমা হয়েছে</h5>
                    <p class="text-muted mt-3">অ্যাডমিন শীঘ্রই আপনার অনুমোদন করবেন</p>
                    <p id="successMessage" style="font-size: 14px;"></p>
                    <button type="button" class="btn btn-primary mt-4" onclick="window.location.href='./?login'">
                        ইমেইল চেক করুন
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
.package-card {
    margin-bottom: 20px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    transition: all 0.3s ease;
}

.package-card:hover {
    border-color: #007bff;
    box-shadow: 0 5px 15px rgba(0,123,255,0.3);
    transform: translateY(-5px);
}

.package-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 20px;
    border-radius: 8px 8px 0 0;
}

.package-header.gold {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.package-header.platinum {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.price-tag {
    font-size: 28px;
    font-weight: bold;
    color: #007bff;
}

.feature-list {
    list-style: none;
    padding: 0;
}

.feature-list li {
    padding: 5px 0;
    padding-left: 25px;
    position: relative;
}

.feature-list li:before {
    content: "✓";
    position: absolute;
    left: 0;
    color: #28a745;
    font-weight: bold;
}
</style>

<script>
let selectedPackage = null;

// প্যাকেজ লোড করুন
$(document).ready(function() {
    loadPackages();
});

function loadPackages() {
    $.ajax({
        url: './?get=get_packages',
        type: 'GET',
        dataType: 'json',
        success: function(packages) {
            let html = '';
            packages.forEach((pkg, index) => {
                let headerClass = '';
                if (index === 2) headerClass = 'gold';
                if (index === 3) headerClass = 'platinum';

                html += `
                <div class="col-md-6 col-lg-3">
                    <div class="card package-card h-100">
                        <div class="package-header ${headerClass}">
                            <h4>${pkg.name}</h4>
                            <p style="font-size: 14px; margin: 0;">${pkg.description}</p>
                        </div>
                        <div class="card-body">
                            <div class="price-tag mb-3">৳ ${pkg.price}</div>
                            <h6>বৈশিষ্ট্য:</h6>
                            <ul class="feature-list">
                                <li>${pkg.data_limit_gb} GB ডেটা</li>
                                <li>${pkg.validity_days} দিন ভ্যালিডিটি</li>
                                ${pkg.features.map(f => `<li>${f}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="card-footer bg-white">
                            <button class="btn btn-primary btn-block" onclick="selectPackage(${JSON.stringify(pkg)})">
                                এখনই কিনুন
                            </button>
                        </div>
                    </div>
                </div>
                `;
            });
            $('#packagesContainer').html(html);
        }
    });
}

function selectPackage(pkg) {
    selectedPackage = pkg;
    
    // প্যাকেজ সারসংক্ষেপ দেখান
    const summary = `
        <strong>প্যাকেজ:</strong> ${pkg.name}<br>
        <strong>ডেটা লিমিট:</strong> ${pkg.data_limit_gb} GB<br>
        <strong>ভ্যালিডিটি:</strong> ${pkg.validity_days} দিন<br>
        <strong class="text-primary" style="font-size: 18px;">মোট মূল্য: ৳ ${pkg.price}</strong>
    `;
    $('#packageSummary').html(summary);
    
    // মডাল খুলুন
    $('#paymentModal').modal('show');
}

function submitPayment() {
    // ফর্ম ভ্যালিডেশন
    if (!$('#fullName').val() || !$('#email').val() || !$('#agreeTerms').is(':checked')) {
        alert('সকল প্রয়োজনীয় ফিল্ড পূরণ করুন');
        return;
    }

    const paymentData = {
        name: $('#fullName').val(),
        email: $('#email').val(),
        phone: $('#phone').val(),
        package_id: selectedPackage.id,
        payment_method: $('#paymentMethod').val()
    };

    $.ajax({
        url: './?post=post_payment_request',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(paymentData),
        success: function(response) {
            if (response.success) {
                $('#paymentModal').modal('hide');
                $('#successMessage').html(`
                    <strong>পেমেন্ট ID:</strong> ${response.payment_id}<br>
                    <strong>ট্রানজেকশন:</strong> ${response.transaction_id}<br>
                    <strong>স্ট্যাটাস:</strong> ${response.status}
                `);
                $('#successModal').modal('show');
                
                // ফর্ম রিসেট করুন
                $('#paymentForm')[0].reset();
            } else {
                alert('ত্রুটি: ' + response.message);
            }
        },
        error: function() {
            alert('পেমেন্ট জমা করতে ব্যর্থ। আবার চেষ্টা করুন।');
        }
    });
}
</script>

<?php include_once('footer_html.php'); ?>
