import React, { useState } from 'react';
import { Search, Download, Calendar, CheckCircle, XCircle } from 'lucide-react';

const paymentHistory = [
  { id: 'TXN001', user: 'Rahim Ahmed', phone: '01712345678', package: '1 Day - 5GB', amount: '৳50', method: 'bKash', transactionId: 'BKS8JH23KL89', status: 'approved', date: '2026-02-05 14:32', approvedBy: 'Admin' },
  { id: 'TXN002', user: 'Fatima Khan', phone: '01823456789', package: '3 Hours - 2GB', amount: '৳30', method: 'Nagad', transactionId: 'NGD9MN45OP12', status: 'approved', date: '2026-02-05 14:19', approvedBy: 'Admin' },
  { id: 'TXN003', user: 'Karim Hossain', phone: '01934567890', package: '7 Days - 20GB', amount: '৳200', method: 'Rocket', transactionId: 'RKT3QR67ST45', status: 'rejected', date: '2026-02-05 13:45', approvedBy: 'Admin' },
  { id: 'TXN004', user: 'Sadia Islam', phone: '01645678901', package: '1 Hour - 1GB', amount: '৳20', method: 'bKash', transactionId: 'BKS5UV89WX23', status: 'approved', date: '2026-02-05 13:15', approvedBy: 'Admin' },
  { id: 'TXN005', user: 'Jahangir Alam', phone: '01756789012', package: '30 Days - 100GB', amount: '৳500', method: 'Nagad', transactionId: 'NGD7YZ12AB56', status: 'approved', date: '2026-02-05 12:50', approvedBy: 'Admin' },
  { id: 'TXN006', user: 'Nasrin Begum', phone: '01867890123', package: '1 Day - 5GB', amount: '৳50', method: 'bKash', transactionId: 'BKS2CD34EF78', status: 'approved', date: '2026-02-05 11:30', approvedBy: 'Admin' },
  { id: 'TXN007', user: 'Tariq Rahman', phone: '01978901234', package: '3 Hours - 2GB', amount: '৳30', method: 'Rocket', transactionId: 'RKT9GH12IJ34', status: 'approved', date: '2026-02-05 10:45', approvedBy: 'Admin' },
  { id: 'TXN008', user: 'Ayesha Siddique', phone: '01589012345', package: '7 Days - 20GB', amount: '৳200', method: 'Nagad', transactionId: 'NGD5KL67MN89', status: 'approved', date: '2026-02-05 09:20', approvedBy: 'Admin' },
];

const PAGE_SIZE = 5;

export default function PaymentHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'approved' | 'rejected'>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPayments = paymentHistory.filter(payment => {
    const matchesSearch = payment.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / PAGE_SIZE));
  const paginatedPayments = filteredPayments.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // Reset page when filters change
  React.useEffect(() => { setCurrentPage(1); }, [searchTerm, statusFilter]);

  const totalApproved = paymentHistory.filter(p => p.status === 'approved').length;
  const totalRejected = paymentHistory.filter(p => p.status === 'rejected').length;
  const totalAmount = paymentHistory.filter(p => p.status === 'approved').reduce((sum, p) => sum + parseInt(p.amount.replace('৳', '')), 0);

  const exportCSV = () => {
    const headers = ['Transaction ID', 'User', 'Phone', 'Package', 'Amount', 'Method', 'Bkash/Nagad ID', 'Status', 'Date', 'By'];
    const rows = filteredPayments.map(p => [p.id, p.user, p.phone, p.package, p.amount, p.method, p.transactionId, p.status, p.date, p.approvedBy]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'payment-history.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Payment History</h1>
        <p className="text-gray-500 mt-1">Complete record of all payment transactions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Transactions</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{paymentHistory.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Approved</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{totalApproved}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Rejected</p>
              <p className="text-2xl font-bold text-red-600 mt-1">{totalRejected}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">৳{totalAmount.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Download className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search by user, transaction ID, or phone..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
            <div className="flex items-center gap-2">
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">All Status</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
              <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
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
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date & Time</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Approved By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedPayments.map((payment) => (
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
                    {payment.status === 'approved' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                        <CheckCircle className="w-3 h-3" />Approved
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700">
                        <XCircle className="w-3 h-3" />Rejected
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{payment.date}</span></td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{payment.approvedBy}</span></td>
                </tr>
              ))}
              {paginatedPayments.length === 0 && (
                <tr><td colSpan={8} className="px-6 py-8 text-center text-gray-500">No transactions found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {Math.min((currentPage - 1) * PAGE_SIZE + 1, filteredPayments.length)}–{Math.min(currentPage * PAGE_SIZE, filteredPayments.length)} of {filteredPayments.length} transactions
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed">
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button key={page} onClick={() => setCurrentPage(page)} className={`px-3 py-1.5 rounded-lg text-sm ${page === currentPage ? 'bg-blue-600 text-white' : 'border border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
                {page}
              </button>
            ))}
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
