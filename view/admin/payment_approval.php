<?php
// view/admin/payments.php - অ্যাডমিনের জন্য পেমেন্ট অনুমোদন প্যানেল

session_start();
error_reporting(0);

// অ্যাডমিন চেক করুন
if (!isset($_SESSION['skynity']) || $_SESSION['skynity'] !== 'admin') {
    header('Location: ./');
    exit;
}

include_once('../header_html.php');
?>

<div class="container-fluid mt-4">
    <div class="row mb-4">
        <div class="col-12">
            <h2 class="mb-0">
                <i class="fas fa-money-check-alt"></i> পেমেন্ট অনুমোদন
            </h2>
        </div>
    </div>

    <!-- নোটিফিকেশন ট্যাব -->
    <div class="row mb-4">
        <div class="col-12">
            <ul class="nav nav-tabs" role="tablist">
                <li class="nav-item">
                    <a class="nav-link active" href="#pending" data-toggle="tab">
                        <i class="fas fa-clock"></i> অপেক্ষমান 
                        <span class="badge badge-warning ml-2" id="pendingCount">0</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#approved" data-toggle="tab">
                        <i class="fas fa-check-circle"></i> অনুমোদিত
                        <span class="badge badge-success ml-2" id="approvedCount">0</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#rejected" data-toggle="tab">
                        <i class="fas fa-times-circle"></i> প্রত্যাখ্যাত
                        <span class="badge badge-danger ml-2" id="rejectedCount">0</span>
                    </a>
                </li>
            </ul>
        </div>
    </div>

    <!-- ট্যাব কন্টেন্ট -->
    <div class="tab-content">
        <!-- অপেক্ষমান পেমেন্ট -->
        <div id="pending" class="tab-pane fade show active">
            <div class="table-responsive">
                <table class="table table-hover" id="pendingTable">
                    <thead class="table-warning">
                        <tr>
                            <th>ব্যবহারকারী</th>
                            <th>ইমেইল</th>
                            <th>প্যাকেজ</th>
                            <th>পরিমাণ</th>
                            <th>আবেদনের সময়</th>
                            <th>পদক্ষেপ</th>
                        </tr>
                    </thead>
                    <tbody id="pendingTableBody">
                        <!-- JavaScript দ্বারা পূরণ করা হবে -->
                    </tbody>
                </table>
                <div id="noPendingMsg" class="alert alert-info">কোন অপেক্ষমান পেমেন্ট নেই</div>
            </div>
        </div>

        <!-- অনুমোদিত পেমেন্ট -->
        <div id="approved" class="tab-pane fade">
            <div class="table-responsive">
                <table class="table table-hover" id="approvedTable">
                    <thead class="table-success">
                        <tr>
                            <th>ব্যবহারকারী</th>
                            <th>ইমেইল</th>
                            <th>প্যাকেজ</th>
                            <th>ভাউচার কোড</th>
                            <th>অনুমোদনের সময়</th>
                        </tr>
                    </thead>
                    <tbody id="approvedTableBody">
                        <!-- JavaScript দ্বারা পূরণ করা হবে -->
                    </tbody>
                </table>
                <div id="noApprovedMsg" class="alert alert-info">কোন অনুমোদিত পেমেন্ট নেই</div>
            </div>
        </div>

        <!-- প্রত্যাখ্যাত পেমেন্ট -->
        <div id="rejected" class="tab-pane fade">
            <div class="table-responsive">
                <table class="table table-hover" id="rejectedTable">
                    <thead class="table-danger">
                        <tr>
                            <th>ব্যবহারকারী</th>
                            <th>ইমেইল</th>
                            <th>প্যাকেজ</th>
                            <th>পরিমাণ</th>
                            <th>প্রত্যাখ্যানের সময়</th>
                        </tr>
                    </thead>
                    <tbody id="rejectedTableBody">
                        <!-- JavaScript দ্বারা পূরণ করা হবে -->
                    </tbody>
                </table>
                <div id="noRejectedMsg" class="alert alert-info">কোন প্রত্যাখ্যাত পেমেন্ট নেই</div>
            </div>
        </div>
    </div>
</div>

<!-- অনুমোদন মডাল -->
<div class="modal fade" id="approvalModal" tabindex="-1" role="dialog">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">পেমেন্ট অনুমোদন</h5>
                <button type="button" class="close" data-dismiss="modal">
                    <span>&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <div id="approvalDetails"></div>
                <div class="alert alert-info mt-3">
                    <strong>📌 নোট:</strong> অনুমোদন করলে স্বয়ংক্রিয়ভাবে ভাউচার তৈরি হবে এবং ব্যবহারকারীকে ইমেইল পাঠানো হবে।
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-danger" onclick="rejectPayment()">
                    <i class="fas fa-times"></i> প্রত্যাখ্যান করুন
                </button>
                <button type="button" class="btn btn-success" onclick="approvePayment()">
                    <i class="fas fa-check"></i> অনুমোদন করুন
                </button>
            </div>
        </div>
    </div>
</div>

<style>
.table-hover tbody tr:hover {
    background-color: rgba(0,0,0,0.05);
}

.badge {
    font-size: 12px;
    padding: 5px 10px;
}

.action-btn {
    padding: 5px 10px;
    font-size: 12px;
}
</style>

<script>
let currentPaymentId = null;
let allPayments = {
    pending: [],
    approved: [],
    rejected: []
};

$(document).ready(function() {
    loadPayments();
    setInterval(loadPayments, 30000); // প্রতি ৩০ সেকেন্ডে রিফ্রেশ করুন
});

function loadPayments() {
    $.ajax({
        url: './?get=get_pending_payments',
        type: 'GET',
        dataType: 'json',
        success: function(response) {
            displayPayments(response.payments);
        }
    });
}

function displayPayments(payments) {
    allPayments = {pending: [], approved: [], rejected: []};

    // পেমেন্ট স্ট্যাটাস অনুযায়ী সাজান
    payments.forEach(payment => {
        if (payment.admin_approval === 'pending') {
            allPayments.pending.push(payment);
        } else if (payment.admin_approval === 'approved') {
            allPayments.approved.push(payment);
        } else if (payment.admin_approval === 'rejected') {
            allPayments.rejected.push(payment);
        }
    });

    // কাউন্ট আপডেট করুন
    $('#pendingCount').text(allPayments.pending.length);
    $('#approvedCount').text(allPayments.approved.length);
    $('#rejectedCount').text(allPayments.rejected.length);

    // সারণী পূরণ করুন
    displayPendingTable();
    displayApprovedTable();
    displayRejectedTable();
}

function displayPendingTable() {
    let html = '';
    if (allPayments.pending.length === 0) {
        $('#noPendingMsg').show();
        $('#pendingTable').hide();
    } else {
        $('#noPendingMsg').hide();
        $('#pendingTable').show();
        
        allPayments.pending.forEach(payment => {
            html += `
            <tr>
                <td><strong>${payment.name}</strong></td>
                <td>${payment.email}</td>
                <td>${payment.package_name}</td>
                <td><span class="badge badge-primary">৳ ${payment.amount}</span></td>
                <td>${new Date(payment.created_at).toLocaleString('bn-BD')}</td>
                <td>
                    <button class="btn btn-sm btn-info action-btn" 
                            onclick="showApprovalModal('${payment.id}')">
                        <i class="fas fa-eye"></i> দেখুন
                    </button>
                </td>
            </tr>
            `;
        });
        
        $('#pendingTableBody').html(html);
    }
}

function displayApprovedTable() {
    let html = '';
    if (allPayments.approved.length === 0) {
        $('#noApprovedMsg').show();
        $('#approvedTable').hide();
    } else {
        $('#noApprovedMsg').hide();
        $('#approvedTable').show();
        
        allPayments.approved.forEach(payment => {
            html += `
            <tr>
                <td><strong>${payment.name}</strong></td>
                <td>${payment.email}</td>
                <td>${payment.package_name}</td>
                <td><code>${payment.voucher_code}</code></td>
                <td>${new Date(payment.approved_at).toLocaleString('bn-BD')}</td>
            </tr>
            `;
        });
        
        $('#approvedTableBody').html(html);
    }
}

function displayRejectedTable() {
    let html = '';
    if (allPayments.rejected.length === 0) {
        $('#noRejectedMsg').show();
        $('#rejectedTable').hide();
    } else {
        $('#noRejectedMsg').hide();
        $('#rejectedTable').show();
        
        allPayments.rejected.forEach(payment => {
            html += `
            <tr>
                <td><strong>${payment.name}</strong></td>
                <td>${payment.email}</td>
                <td>${payment.package_name}</td>
                <td><span class="badge badge-danger">৳ ${payment.amount}</span></td>
                <td>${new Date(payment.approved_at).toLocaleString('bn-BD')}</td>
            </tr>
            `;
        });
        
        $('#rejectedTableBody').html(html);
    }
}

function showApprovalModal(paymentId) {
    currentPaymentId = paymentId;
    const payment = allPayments.pending.find(p => p.id === paymentId);
    
    if (payment) {
        const details = `
            <div class="card">
                <div class="card-body">
                    <h6 class="card-title">ব্যবহারকারীর তথ্য</h6>
                    <p><strong>নাম:</strong> ${payment.name}</p>
                    <p><strong>ইমেইল:</strong> ${payment.email}</p>
                    <p><strong>ফোন:</strong> ${payment.phone || 'উপলব্ধ নেই'}</p>
                </div>
            </div>
            <div class="card mt-3">
                <div class="card-body">
                    <h6 class="card-title">প্যাকেজ তথ্য</h6>
                    <p><strong>প্যাকেজ:</strong> ${payment.package_name}</p>
                    <p><strong>মূল্য:</strong> ৳ ${payment.amount}</p>
                    <p><strong>পেমেন্ট পদ্ধতি:</strong> ${payment.payment_method}</p>
                    <p><strong>ট্রানজেকশন ID:</strong> <code>${payment.transaction_id}</code></p>
                </div>
            </div>
        `;
        
        $('#approvalDetails').html(details);
        $('#approvalModal').modal('show');
    }
}

function approvePayment() {
    if (!currentPaymentId) return;
    
    $.ajax({
        url: './?post=post_approve_payment',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({
            payment_id: currentPaymentId,
            action: 'approve'
        }),
        success: function(response) {
            if (response.success) {
                alert('✅ পেমেন্ট অনুমোদিত হয়েছে এবং ভাউচার তৈরি করা হয়েছে!');
                $('#approvalModal').modal('hide');
                loadPayments();
            } else {
                alert('❌ ত্রুটি: ' + response.message);
            }
        }
    });
}

function rejectPayment() {
    if (!currentPaymentId) return;
    
    if (!confirm('এই পেমেন্ট প্রত্যাখ্যান করতে সত্যিই চান?')) return;
    
    $.ajax({
        url: './?post=post_approve_payment',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({
            payment_id: currentPaymentId,
            action: 'reject'
        }),
        success: function(response) {
            if (response.success) {
                alert('ℹ️ পেমেন্ট প্রত্যাখ্যান করা হয়েছে');
                $('#approvalModal').modal('hide');
                loadPayments();
            } else {
                alert('❌ ত্রুটি: ' + response.message);
            }
        }
    });
}
</script>

<?php include_once('../footer_html.php'); ?>
