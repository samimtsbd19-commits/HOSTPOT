import React, { useState } from 'react';
import { Check, X, Eye, Download, Search, Filter } from 'lucide-react';

const initialPending = [
  { id: 'TXN001', user: 'Rahim Ahmed', phone: '01712345678', package: '1 Day - 5GB', amount: '৳50', method: 'bKash', transactionId: 'BKS8JH23KL89', screenshot: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop', submittedAt: '2 mins ago', date: '2026-02-05 14:32' },
  { id: 'TXN002', user: 'Fatima Khan', phone: '01823456789', package: '3 Hours - 2GB', amount: '৳30', method: 'Nagad', transactionId: 'NGD9MN45OP12', screenshot: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=400&h=300&fit=crop', submittedAt: '15 mins ago', date: '2026-02-05 14:19' },
  { id: 'TXN003', user: 'Karim Hossain', phone: '01934567890', package: '7 Days - 20GB', amount: '৳200', method: 'Rocket', transactionId: 'RKT3QR67ST45', screenshot: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop', submittedAt: '28 mins ago', date: '2026-02-05 14:06' },
  { id: 'TXN004', user: 'Sadia Islam', phone: '01645678901', package: '1 Hour - 1GB', amount: '৳20', method: 'bKash', transactionId: 'BKS5UV89WX23', screenshot: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=400&h=300&fit=crop', submittedAt: '1 hour ago', date: '2026-02-05 13:34' },
  { id: 'TXN005', user: 'Jahangir Alam', phone: '01756789012', package: '30 Days - 100GB', amount: '৳500', method: 'Nagad', transactionId: 'NGD7YZ12AB56', screenshot: 'https://images.unsplash.com/photo-1589758438368-0ad531db3366?w=400&h=300&fit=crop', submittedAt: '2 hours ago', date: '2026-02-05 12:34' },
];

export default function PendingPayments() {
  const [payments, setPayments] = useState(initialPending);
  const [selectedPayment, setSelectedPayment] = useState<typeof initialPending[0] | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const filteredPayments = payments.filter(payment =>
    payment.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.phone.includes(searchTerm)
  );

  const handleApprove = (payment: typeof initialPending[0]) => {
    setPayments(prev => prev.filter(p => p.id !== payment.id));
    setSelectedPayment(null);
    showToast(`Payment ${payment.id} approved — user created for ${payment.user}`);
  };

  const handleReject = (payment: typeof initialPending[0]) => {
    setPayments(prev => prev.filter(p => p.id !== payment.id));
    setSelectedPayment(null);
    showToast(`Payment ${payment.id} rejected for ${payment.user}`, 'error');
  };

  const totalAmount = payments.reduce((sum, p) => sum + parseInt(p.amount.replace('৳', '')), 0);

  return (
    <div className="space-y-6">
      {toast && (
        <div className={`fixed top-6 right-6 z-50 ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'} text-white px-5 py-3 rounded-lg shadow-lg`}>
          {toast.msg}
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pending Payments</h1>
        <p className="text-gray-500 mt-1">Review and approve payment submissions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Review</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">{payments.length}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Download className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Amount</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">৳{totalAmount}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Download className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg. Wait Time</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">45 mins</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Download className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search by user, transaction ID, or phone..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Transaction</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Package</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Method</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Submitted</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{payment.id}</div>
                    <div className="text-sm text-gray-500 font-mono">{payment.transactionId}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{payment.user}</div>
                    <div className="text-sm text-gray-500">{payment.phone}</div>
                  </td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{payment.package}</span></td>
                  <td className="px-6 py-4"><span className="text-sm font-semibold text-gray-900">{payment.amount}</span></td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">{payment.method}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{payment.submittedAt}</div>
                    <div className="text-xs text-gray-500">{payment.date}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setSelectedPayment(payment)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="View Details">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleApprove(payment)} className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors" title="Approve">
                        <Check className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleReject(payment)} className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors" title="Reject">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredPayments.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-8 text-center text-gray-500">No pending payments</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Payment Details</h2>
              <p className="text-gray-500 mt-1">Transaction ID: {selectedPayment.id}</p>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase mb-3">User Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-sm text-gray-500">Name</p><p className="font-medium text-gray-900">{selectedPayment.user}</p></div>
                  <div><p className="text-sm text-gray-500">Phone</p><p className="font-medium text-gray-900">{selectedPayment.phone}</p></div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase mb-3">Package Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-sm text-gray-500">Package</p><p className="font-medium text-gray-900">{selectedPayment.package}</p></div>
                  <div><p className="text-sm text-gray-500">Amount</p><p className="font-medium text-gray-900">{selectedPayment.amount}</p></div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase mb-3">Payment Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-sm text-gray-500">Method</p><p className="font-medium text-gray-900">{selectedPayment.method}</p></div>
                  <div><p className="text-sm text-gray-500">Transaction ID</p><p className="font-medium text-gray-900 font-mono text-sm">{selectedPayment.transactionId}</p></div>
                  <div><p className="text-sm text-gray-500">Submitted</p><p className="font-medium text-gray-900">{selectedPayment.date}</p></div>
                  <div><p className="text-sm text-gray-500">Time Ago</p><p className="font-medium text-gray-900">{selectedPayment.submittedAt}</p></div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase mb-3">Payment Screenshot</h3>
                <div className="bg-gray-100 rounded-lg overflow-hidden">
                  <img src={selectedPayment.screenshot} alt="Payment Screenshot" className="w-full h-auto" />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex items-center justify-between">
              <button onClick={() => setSelectedPayment(null)} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">Close</button>
              <div className="flex items-center gap-3">
                <button onClick={() => handleReject(selectedPayment)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-lg shadow-lg shadow-red-500/30 hover:shadow-xl transition-all">
                  <X className="w-4 h-4" />
                  Reject
                </button>
                <button onClick={() => handleApprove(selectedPayment)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg shadow-lg shadow-green-500/30 hover:shadow-xl transition-all">
                  <Check className="w-4 h-4" />
                  Approve & Create User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
