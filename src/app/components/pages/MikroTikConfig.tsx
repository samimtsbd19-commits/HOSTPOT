import React, { useState, useEffect } from 'react';
import { Wifi, CheckCircle, XCircle, RefreshCw, Save, Server, Shield } from 'lucide-react';

interface RouterInfo {
  routerName: string;
  model: string;
  version: string;
  uptime: string;
  cpuLoad: string;
}

export default function MikroTikConfig() {
  const [isConnected, setIsConnected] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [routerInfo, setRouterInfo] = useState<RouterInfo>({ routerName: '—', model: '—', version: '—', uptime: '—', cpuLoad: '—' });

  // API Connection form state
  const [apiForm, setApiForm] = useState({ host: '192.168.88.1', port: '8728', username: 'admin', password: '', useSSL: false });
  // Hotspot form state
  const [hsForm, setHsForm] = useState({ server: 'hotspot1', interface: 'bridge1', pool: '10.5.50.2-10.5.50.254', dns: '8.8.8.8, 8.8.4.4', timeout: '60' });

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  // Fetch router info on mount
  useEffect(() => {
    fetch('/api/mikrotik/info')
      .then(res => res.json())
      .then(data => {
        if (data.connected) {
          setIsConnected(true);
          setRouterInfo(data);
        }
      })
      .catch(() => { /* API not running — stay disconnected */ });
  }, []);

  const handleTestConnection = async () => {
    setIsTesting(true);
    try {
      const res = await fetch('/api/mikrotik/test', { method: 'POST' });
      const data = await res.json();
      setIsTesting(false);
      if (data.connected) {
        setIsConnected(true);
        setRouterInfo(data);
        showToast(`Connected — ${data.routerName} (${data.model}) responding`);
      } else {
        setIsConnected(false);
        showToast('Connection failed: ' + (data.error || 'Unknown error'), 'error');
      }
    } catch {
      setIsTesting(false);
      setIsConnected(false);
      showToast('API server not reachable — run `npm run api`', 'error');
    }
  };

  const handleSaveAPI = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('API connection settings saved');
  };

  const handleSaveHotspot = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Hotspot settings saved');
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className={`fixed top-6 right-6 z-50 ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'} text-white px-5 py-3 rounded-lg shadow-lg`}>
          {toast.msg}
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-gray-900">MikroTik Configuration</h1>
        <p className="text-gray-500 mt-1">Manage your MikroTik RouterOS connection settings</p>
      </div>

      {/* Connection Status */}
      <div className={`rounded-xl shadow-sm border-2 p-6 ${isConnected ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${isConnected ? 'bg-green-100' : 'bg-red-100'}`}>
              {isConnected ? <CheckCircle className="w-8 h-8 text-green-600" /> : <XCircle className="w-8 h-8 text-red-600" />}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{isConnected ? 'Connected to MikroTik' : 'Connection Failed'}</h2>
              <p className={`text-sm mt-1 ${isConnected ? 'text-green-700' : 'text-red-700'}`}>
                {isConnected ? 'RouterOS API is responding normally' : 'Unable to reach RouterOS API'}
              </p>
            </div>
          </div>
          <button onClick={handleTestConnection} disabled={isTesting} className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isConnected ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-red-600 text-white hover:bg-red-700'} disabled:opacity-50`}>
            <RefreshCw className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
            {isTesting ? 'Testing...' : 'Test Connection'}
          </button>
        </div>
      </div>

      {/* Router Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500">Router Name</p><p className="text-lg font-bold text-gray-900 mt-1">{routerInfo.routerName}</p></div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center"><Server className="w-6 h-6 text-blue-600" /></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500">Model / Version</p><p className="text-lg font-bold text-gray-900 mt-1">{routerInfo.model}</p><p className="text-xs text-gray-400">v{routerInfo.version}</p></div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center"><Shield className="w-6 h-6 text-purple-600" /></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500">Uptime</p><p className="text-lg font-bold text-gray-900 mt-1">{routerInfo.uptime}</p></div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center"><CheckCircle className="w-6 h-6 text-green-600" /></div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500">CPU Load</p><p className="text-lg font-bold text-gray-900 mt-1">{routerInfo.cpuLoad}%</p></div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center"><Wifi className="w-6 h-6 text-orange-600" /></div>
          </div>
        </div>
      </div>

      {/* Configuration Forms */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* API Connection Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900">API Connection Settings</h2>
            <p className="text-sm text-gray-500">Configure MikroTik RouterOS API connection</p>
          </div>
          <form onSubmit={handleSaveAPI} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Router IP Address</label>
              <input type="text" value={apiForm.host} onChange={e => setApiForm(f => ({ ...f, host: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">API Port</label>
              <input type="number" value={apiForm.port} onChange={e => setApiForm(f => ({ ...f, port: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input type="text" value={apiForm.username} onChange={e => setApiForm(f => ({ ...f, username: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" value={apiForm.password} onChange={e => setApiForm(f => ({ ...f, password: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="useSSL" checked={apiForm.useSSL} onChange={e => setApiForm(f => ({ ...f, useSSL: e.target.checked }))} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
              <label htmlFor="useSSL" className="text-sm text-gray-700">Use SSL/TLS Connection</label>
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Save className="w-4 h-4" />
              Save Connection Settings
            </button>
          </form>
        </div>

        {/* Hotspot Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900">Hotspot Settings</h2>
            <p className="text-sm text-gray-500">Configure hotspot server parameters</p>
          </div>
          <form onSubmit={handleSaveHotspot} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hotspot Server Name</label>
              <input type="text" value={hsForm.server} onChange={e => setHsForm(f => ({ ...f, server: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Interface</label>
              <select value={hsForm.interface} onChange={e => setHsForm(f => ({ ...f, interface: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="bridge1">bridge1</option>
                <option value="wlan1">wlan1</option>
                <option value="wlan2">wlan2</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address Pool</label>
              <input type="text" value={hsForm.pool} onChange={e => setHsForm(f => ({ ...f, pool: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">DNS Servers</label>
              <input type="text" value={hsForm.dns} onChange={e => setHsForm(f => ({ ...f, dns: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Session Timeout (minutes)</label>
              <input type="number" value={hsForm.timeout} onChange={e => setHsForm(f => ({ ...f, timeout: e.target.value }))} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Save className="w-4 h-4" />
              Save Hotspot Settings
            </button>
          </form>
        </div>
      </div>

      {/* User Profile Templates */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900">User Profile Templates</h2>
          <p className="text-sm text-gray-500">Default user profiles for different packages</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Profile Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Speed Limit</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Data Limit</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Session Timeout</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { name: '1H-Basic', speed: '5M/5M', data: '1 GB', timeout: '1h' },
                { name: '3H-Standard', speed: '10M/10M', data: '2 GB', timeout: '3h' },
                { name: '1D-Premium', speed: '20M/20M', data: '5 GB', timeout: '1d' },
              ].map(profile => (
                <tr key={profile.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4"><span className="font-medium text-gray-900">{profile.name}</span></td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{profile.speed}</span></td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{profile.data}</span></td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{profile.timeout}</span></td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">Active</span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => showToast(`Editing profile: ${profile.name}`)} className="text-sm text-blue-600 hover:text-blue-700 font-medium">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
