import React, { useState } from 'react';
import { Save, Bell, Globe, Shield, CreditCard, Smartphone, Activity, Lock, Unlock, CheckCircle, XCircle } from 'lucide-react';

export default function Settings() {
  const [liveReport, setLiveReport] = useState(true);
  const [serverLocked, setServerLocked] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  // General form
  const [general, setGeneral] = useState({ name: 'SKYNITY Hotspot', email: 'admin@skynity.com', phone: '+880 1712-345678', timezone: 'Asia/Dhaka (GMT+6)', language: 'English' });

  // Payment accounts
  const [payments, setPayments] = useState({ bkash: '01712-345678', nagad: '01823-456789', rocket: '01934-567890' });

  // Security form
  const [security, setSecurity] = useState({ current: '', newPass: '', confirm: '' });

  // Notification toggles
  const [notifs, setNotifs] = useState({ payment: true, signup: true, daily: false, system: true });

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('General settings saved');
  };

  const handleSavePayments = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Payment settings saved');
  };

  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!security.current || !security.newPass || !security.confirm) {
      showToast('Please fill all password fields', 'error');
      return;
    }
    if (security.newPass !== security.confirm) {
      showToast('New passwords do not match', 'error');
      return;
    }
    if (security.newPass.length < 8) {
      showToast('Password must be at least 8 characters', 'error');
      return;
    }
    setSecurity({ current: '', newPass: '', confirm: '' });
    showToast('Password updated successfully');
  };

  const ToggleSwitch = ({ checked, onChange, color }: { checked: boolean; onChange: () => void; color: string }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
      <div className={`w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:${color}`}></div>
    </label>
  );

  return (
    <div className="space-y-6">
      {toast && (
        <div className={`fixed top-6 right-6 z-50 ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'} text-white px-5 py-3 rounded-lg shadow-lg`}>
          {toast.msg}
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your system preferences and configurations</p>
      </div>

      {/* Live Report & Server Lock */}
      <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Live Monitoring & Security</h2>
            <p className="text-sm text-gray-500">Control real-time updates and server security</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${liveReport ? 'bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/50' : 'bg-gray-100'}`}>
                <Activity className={`w-6 h-6 ${liveReport ? 'text-white animate-pulse' : 'text-gray-400'}`} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Live Report</h3>
                <p className="text-sm text-gray-500">রিয়েল-টাইম আপডেট</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">Enable real-time data updates for dashboard, user activity, and payment notifications.</p>
            <button onClick={() => setLiveReport(!liveReport)} className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${liveReport ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30' : 'bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-lg shadow-gray-500/30'}`}>
              {liveReport ? <><CheckCircle className="w-5 h-5" /><span>Live Report Enabled</span></> : <><XCircle className="w-5 h-5" /><span>Live Report Disabled</span></>}
            </button>
            {liveReport && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800 flex items-center gap-2"><Activity className="w-4 h-4 animate-pulse" />Real-time updates are active</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${serverLocked ? 'bg-gradient-to-br from-red-500 to-rose-600 shadow-lg shadow-red-500/50' : 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/50'}`}>
                {serverLocked ? <Lock className="w-6 h-6 text-white" /> : <Unlock className="w-6 h-6 text-white" />}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Server Lock</h3>
                <p className="text-sm text-gray-500">সার্ভার সিকিউরিটি</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">Lock server to prevent unauthorized access and modifications during maintenance.</p>
            <button onClick={() => setServerLocked(!serverLocked)} className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${serverLocked ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg shadow-red-500/30' : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30'}`}>
              {serverLocked ? <><Lock className="w-5 h-5" /><span>Server Locked</span></> : <><Unlock className="w-5 h-5" /><span>Server Unlocked</span></>}
            </button>
            {serverLocked && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800 flex items-center gap-2"><Lock className="w-4 h-4" />Server is in maintenance mode</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">General Settings</h2>
              <p className="text-sm text-gray-500">Basic system configuration</p>
            </div>
          </div>
          <form onSubmit={handleSaveGeneral} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
              <input type="text" value={general.name} onChange={e => setGeneral(g => ({ ...g, name: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Business Email</label>
              <input type="email" value={general.email} onChange={e => setGeneral(g => ({ ...g, email: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
              <input type="tel" value={general.phone} onChange={e => setGeneral(g => ({ ...g, phone: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
              <select value={general.timezone} onChange={e => setGeneral(g => ({ ...g, timezone: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Asia/Dhaka (GMT+6)</option>
                <option>Asia/Kolkata (GMT+5:30)</option>
                <option>UTC (GMT+0)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
              <select value={general.language} onChange={e => setGeneral(g => ({ ...g, language: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>English</option>
                <option>বাংলা (Bengali)</option>
              </select>
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all">
              <Save className="w-4 h-4" />
              Save General Settings
            </button>
          </form>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-lg">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
              <p className="text-sm text-gray-500">নোটিফিকেশন সেটিংস</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { key: 'payment' as const, title: 'New Payment Notifications', sub: 'নতুন পেমেন্ট নোটিফিকেশন', bg: 'from-blue-50 to-indigo-50', border: 'border-blue-100' },
              { key: 'signup' as const, title: 'New User Signup', sub: 'নতুন ইউজার সাইনআপ', bg: 'from-green-50 to-emerald-50', border: 'border-green-100' },
              { key: 'daily' as const, title: 'Daily Reports', sub: 'দৈনিক রিপোর্ট', bg: 'from-purple-50 to-pink-50', border: 'border-purple-100' },
              { key: 'system' as const, title: 'System Alerts', sub: 'সিস্টেম অ্যালার্ট', bg: 'from-orange-50 to-red-50', border: 'border-orange-100' },
            ].map(item => (
              <div key={item.key} className={`flex items-center justify-between p-4 bg-gradient-to-r ${item.bg} rounded-lg border ${item.border}`}>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{item.title}</p>
                  <p className="text-sm text-gray-500">{item.sub}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={notifs[item.key]} onChange={() => setNotifs(n => ({ ...n, [item.key]: !n[item.key] }))} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Gateway Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Payment Methods</h2>
              <p className="text-sm text-gray-500">Configure payment gateway settings</p>
            </div>
          </div>
          <form onSubmit={handleSavePayments} className="space-y-4">
            {[
              { key: 'bkash' as const, label: 'bKash', color: 'pink' },
              { key: 'nagad' as const, label: 'Nagad', color: 'orange' },
              { key: 'rocket' as const, label: 'Rocket', color: 'purple' },
            ].map(method => (
              <div key={method.key} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-${method.color}-100 rounded-lg flex items-center justify-center`}>
                      <Smartphone className={`w-5 h-5 text-${method.color}-600`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{method.label}</h3>
                      <p className="text-sm text-gray-500">Mobile banking</p>
                    </div>
                  </div>
                </div>
                <input type="text" value={payments[method.key]} onChange={e => setPayments(p => ({ ...p, [method.key]: e.target.value }))} placeholder={`${method.label} Account Number`} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            ))}
            <button type="submit" className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Save className="w-4 h-4" />
              Save Payment Settings
            </button>
          </form>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-rose-600 rounded-lg flex items-center justify-center shadow-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Security</h2>
              <p className="text-sm text-gray-500">Account security settings</p>
            </div>
          </div>
          <form onSubmit={handleSaveSecurity} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
              <input type="password" value={security.current} onChange={e => setSecurity(s => ({ ...s, current: e.target.value }))} placeholder="Enter current password" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input type="password" value={security.newPass} onChange={e => setSecurity(s => ({ ...s, newPass: e.target.value }))} placeholder="Enter new password" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
              <input type="password" value={security.confirm} onChange={e => setSecurity(s => ({ ...s, confirm: e.target.value }))} placeholder="Confirm new password" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800"><strong>Password Requirements:</strong> At least 8 characters, including uppercase, lowercase, numbers, and special characters.</p>
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              <Shield className="w-4 h-4" />
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
