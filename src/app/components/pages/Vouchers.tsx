import React, { useState } from 'react';
import { Ticket, Download, Copy, CheckCircle, RefreshCw } from 'lucide-react';

const initialVouchers = [
  { code: 'SKY-1H-A8K9J2', package: '1 Hour - 1GB', status: 'active' as const, created: '2026-02-05', used: false, usedBy: undefined as string | undefined, usedAt: undefined as string | undefined },
  { code: 'SKY-3H-B7L3M4', package: '3 Hours - 2GB', status: 'active' as const, created: '2026-02-05', used: false, usedBy: undefined, usedAt: undefined },
  { code: 'SKY-1D-C6N5P8', package: '1 Day - 5GB', status: 'used' as const, created: '2026-02-04', used: true, usedBy: 'Rahim Ahmed', usedAt: '2026-02-04 10:30' },
  { code: 'SKY-7D-D9Q7R1', package: '7 Days - 20GB', status: 'active' as const, created: '2026-02-03', used: false, usedBy: undefined, usedAt: undefined },
  { code: 'SKY-30D-E2S4T6', package: '30 Days - 100GB', status: 'active' as const, created: '2026-02-02', used: false, usedBy: undefined, usedAt: undefined },
  { code: 'SKY-1H-F5U8V3', package: '1 Hour - 1GB', status: 'expired' as const, created: '2026-01-28', used: false, usedBy: undefined, usedAt: undefined },
];

const packageOptions = [
  '1 Hour - 1GB (৳20)',
  '3 Hours - 2GB (৳30)',
  '1 Day - 5GB (৳50)',
  '7 Days - 20GB (৳200)',
  '30 Days - 100GB (৳500)',
];

export default function Vouchers() {
  const [vouchers, setVouchers] = useState(initialVouchers);
  const [showGenerator, setShowGenerator] = useState(false);
  const [generatedVouchers, setGeneratedVouchers] = useState<string[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState(packageOptions[0]);
  const [quantity, setQuantity] = useState(5);
  const [validity, setValidity] = useState(30);
  const [prefix, setPrefix] = useState('SKY');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleGenerate = () => {
    const packageLabel = selectedPackage.split(' (')[0];
    const durationPrefix = packageLabel.startsWith('1 Hour') ? '1H'
      : packageLabel.startsWith('3 Hours') ? '3H'
      : packageLabel.startsWith('1 Day') ? '1D'
      : packageLabel.startsWith('7 Days') ? '7D'
      : '30D';

    const newCodes = Array.from({ length: quantity }, () => {
      const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
      return `${prefix}-${durationPrefix}-${rand}`;
    });
    setGeneratedVouchers(newCodes);
  };

  const saveVouchers = () => {
    const packageLabel = selectedPackage.split(' (')[0];
    const today = new Date().toISOString().split('T')[0];
    const newVouchers = generatedVouchers.map(code => ({
      code,
      package: packageLabel,
      status: 'active' as const,
      created: today,
      used: false,
      usedBy: undefined as string | undefined,
      usedAt: undefined as string | undefined,
    }));
    setVouchers(prev => [...newVouchers, ...prev]);
    showToast(`${generatedVouchers.length} voucher(s) added successfully`);
    setGeneratedVouchers([]);
    setShowGenerator(false);
  };

  const exportCSV = () => {
    const headers = ['Code', 'Package', 'Status', 'Created', 'Used By', 'Used At'];
    const rows = vouchers.map(v => [v.code, v.package, v.status, v.created, v.usedBy || '', v.usedAt || '']);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vouchers.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalActive = vouchers.filter(v => v.status === 'active').length;
  const totalUsed = vouchers.filter(v => v.status === 'used').length;
  const totalExpired = vouchers.filter(v => v.status === 'expired').length;

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg">
          {toast}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Voucher Management</h1>
          <p className="text-gray-500 mt-1">Generate and manage voucher codes</p>
        </div>
        <button onClick={() => setShowGenerator(true)} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg shadow-lg shadow-purple-500/30 hover:shadow-xl transition-all">
          <Ticket className="w-5 h-5" />
          Generate Vouchers
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Vouchers</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{vouchers.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Ticket className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{totalActive}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Used</p>
              <p className="text-2xl font-bold text-purple-600 mt-1">{totalUsed}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Expired</p>
              <p className="text-2xl font-bold text-red-600 mt-1">{totalExpired}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Recent Vouchers</h2>
              <p className="text-sm text-gray-500">Latest generated voucher codes</p>
            </div>
            <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Voucher Code</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Package</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Created</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Usage</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {vouchers.map((voucher) => (
                <tr key={voucher.code} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <code className="px-3 py-1.5 bg-gray-100 text-gray-900 font-mono text-sm rounded border border-gray-200">{voucher.code}</code>
                      <button onClick={() => copyToClipboard(voucher.code)} className="p-1 text-gray-500 hover:text-blue-600 transition-colors" title="Copy code">
                        {copiedCode === voucher.code ? <CheckCircle className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{voucher.package}</span></td>
                  <td className="px-6 py-4">
                    {voucher.status === 'active' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">Active</span>}
                    {voucher.status === 'used' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">Used</span>}
                    {voucher.status === 'expired' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700">Expired</span>}
                  </td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{voucher.created}</span></td>
                  <td className="px-6 py-4">
                    {voucher.used ? (
                      <div className="text-sm">
                        <div className="text-gray-900">{voucher.usedBy}</div>
                        <div className="text-gray-500 text-xs">{voucher.usedAt}</div>
                      </div>
                    ) : <span className="text-sm text-gray-500">Not used</span>}
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generator Modal */}
      {showGenerator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Generate Vouchers</h2>
              <p className="text-gray-500 mt-1">Create new voucher codes for your packages</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Package</label>
                  <select value={selectedPackage} onChange={e => setSelectedPackage(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {packageOptions.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Number of Vouchers</label>
                  <input type="number" value={quantity} onChange={e => setQuantity(Math.min(100, Math.max(1, +e.target.value)))} min="1" max="100" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Validity Period (Days)</label>
                  <input type="number" value={validity} onChange={e => setValidity(Math.max(1, +e.target.value))} min="1" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prefix</label>
                  <input type="text" value={prefix} onChange={e => setPrefix(e.target.value)} placeholder="e.g., SKY" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              {generatedVouchers.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Generated Vouchers</h3>
                  <div className="bg-gray-50 rounded-lg p-4 max-h-60 overflow-y-auto">
                    {generatedVouchers.map((code, index) => (
                      <div key={index} className="flex items-center justify-between py-2">
                        <code className="text-sm font-mono text-gray-900">{code}</code>
                        <button onClick={() => copyToClipboard(code)} className="text-blue-600 hover:text-blue-700">
                          {copiedCode === code ? <CheckCircle className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => {
                        const csv = generatedVouchers.join('\n');
                        const blob = new Blob([csv], { type: 'text/csv' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'generated-vouchers.csv';
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download CSV
                    </button>
                    <button onClick={saveVouchers} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                      <CheckCircle className="w-4 h-4" />
                      Save to List
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-200 flex items-center justify-end gap-3">
              <button onClick={() => { setShowGenerator(false); setGeneratedVouchers([]); }} className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">Close</button>
              <button onClick={handleGenerate} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <RefreshCw className="w-4 h-4" />
                Generate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
