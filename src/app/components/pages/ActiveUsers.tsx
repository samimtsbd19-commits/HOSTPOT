import React, { useState } from 'react';
import { Search, Filter, Power, Clock, MoreVertical, Download, X } from 'lucide-react';

const initialUsers = [
  { id: '1', username: 'user_rahim001', name: 'Rahim Ahmed', phone: '01712345678', package: '1 Day - 5GB', ip: '10.5.50.102', mac: '00:11:22:33:44:55', connected: '2h 35m', used: '2.3 GB', remaining: '2.7 GB', status: 'online', expiry: '22 hours' },
  { id: '2', username: 'user_fatima002', name: 'Fatima Khan', phone: '01823456789', package: '3 Hours - 2GB', ip: '10.5.50.105', mac: '00:11:22:33:44:66', connected: '45m', used: '850 MB', remaining: '1.15 GB', status: 'online', expiry: '2 hours' },
  { id: '3', username: 'user_karim003', name: 'Karim Hossain', phone: '01934567890', package: '7 Days - 20GB', ip: '10.5.50.108', mac: '00:11:22:33:44:77', connected: '5h 12m', used: '8.5 GB', remaining: '11.5 GB', status: 'online', expiry: '5 days' },
  { id: '4', username: 'user_sadia004', name: 'Sadia Islam', phone: '01645678901', package: '1 Hour - 1GB', ip: '10.5.50.112', mac: '00:11:22:33:44:88', connected: '28m', used: '450 MB', remaining: '550 MB', status: 'online', expiry: '32 minutes' },
  { id: '5', username: 'user_jahangir005', name: 'Jahangir Alam', phone: '01756789012', package: '30 Days - 100GB', ip: '10.5.50.115', mac: '00:11:22:33:44:99', connected: '12h 45m', used: '15.2 GB', remaining: '84.8 GB', status: 'online', expiry: '28 days' },
];

export default function ActiveUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showFilter, setShowFilter] = useState(false);
  const [filterPackage, setFilterPackage] = useState('all');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm);
    const matchesPackage = filterPackage === 'all' || user.package.startsWith(filterPackage);
    return matchesSearch && matchesPackage;
  });

  const toggleUser = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  const toggleAll = () => {
    setSelectedUsers(
      selectedUsers.length === filteredUsers.length ? [] : filteredUsers.map(u => u.id)
    );
  };

  const disconnectUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    setUsers(prev => prev.filter(u => u.id !== userId));
    setSelectedUsers(prev => prev.filter(id => id !== userId));
    showToast(`${user?.name} disconnected successfully`);
  };

  const disconnectSelected = () => {
    const count = selectedUsers.length;
    setUsers(prev => prev.filter(u => !selectedUsers.includes(u.id)));
    setSelectedUsers([]);
    showToast(`${count} user(s) disconnected`);
  };

  const exportCSV = () => {
    const headers = ['Username', 'Name', 'Phone', 'Package', 'IP', 'MAC', 'Connected', 'Used', 'Remaining', 'Status', 'Expiry'];
    const rows = users.map(u => [u.username, u.name, u.phone, u.package, u.ip, u.mac, u.connected, u.used, u.remaining, u.status, u.expiry]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'active-users.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const packageOptions = ['all', '1 Hour', '3 Hours', '1 Day', '7 Days', '30 Days'];

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg">
          {toast}
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Active Users</h1>
        <p className="text-gray-500 mt-1">Monitor and manage currently connected users</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Online Now</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{users.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Power className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Data Used</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">27.3 GB</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Download className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg. Session</p>
              <p className="text-2xl font-bold text-purple-600 mt-1">4h 12m</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Expiring Soon</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">12</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="relative flex-1 max-w-md min-w-[200px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, username, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  onClick={() => setShowFilter(!showFilter)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 ${showFilter ? 'ring-2 ring-blue-500' : ''}`}
                >
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                {showFilter && (
                  <div className="absolute top-full mt-2 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-3 min-w-[180px]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500 uppercase">Package</span>
                      <button onClick={() => setShowFilter(false)}><X className="w-4 h-4 text-gray-400" /></button>
                    </div>
                    {packageOptions.map(opt => (
                      <button
                        key={opt}
                        onClick={() => { setFilterPackage(opt); setShowFilter(false); }}
                        className={`w-full text-left px-3 py-1.5 text-sm rounded-md hover:bg-gray-50 ${filterPackage === opt ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'}`}
                      >
                        {opt === 'all' ? 'All Packages' : opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 border border-blue-200 rounded-lg">
                <Download className="w-4 h-4" />
                Export
              </button>
              {selectedUsers.length > 0 && (
                <button onClick={disconnectSelected} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100">
                  <Power className="w-4 h-4" />
                  Disconnect ({selectedUsers.length})
                </button>
              )}
            </div>
          </div>
          {filterPackage !== 'all' && (
            <div className="mt-3 flex items-center gap-2">
              <span className="text-sm text-gray-500">Filtering:</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                {filterPackage}
                <button onClick={() => setFilterPackage('all')}><X className="w-3 h-3" /></button>
              </span>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input type="checkbox" checked={filteredUsers.length > 0 && selectedUsers.length === filteredUsers.length} onChange={toggleAll} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Package</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">IP/MAC</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Connected</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Data Usage</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Expires In</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <input type="checkbox" checked={selectedUsers.includes(user.id)} onChange={() => toggleUser(user.id)} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-500">{user.username}</div>
                    <div className="text-sm text-gray-500">{user.phone}</div>
                  </td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{user.package}</span></td>
                  <td className="px-6 py-4">
                    <div className="text-gray-900 font-mono text-sm">{user.ip}</div>
                    <div className="text-gray-500 font-mono text-xs">{user.mac}</div>
                  </td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{user.connected}</span></td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{user.used}</div>
                    <div className="text-gray-500 text-xs">{user.remaining} left</div>
                  </td>
                  <td className="px-6 py-4"><span className="text-sm text-gray-900">{user.expiry}</span></td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                      Online
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => disconnectUser(user.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors" title="Disconnect">
                        <Power className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-gray-600 hover:bg-gray-50 rounded transition-colors" title="More">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr><td colSpan={9} className="px-6 py-8 text-center text-gray-500">No users found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
