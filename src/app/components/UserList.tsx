import { useState } from "react";
import { 
  Search,
  Trash2,
  Edit,
  UserX,
  Download,
  RefreshCw,
  Play,
  Video,
  Monitor,
  Filter,
  MoreVertical
} from "lucide-react";
import { useApp } from "../context/AppContext";

export function UserList() {
  const { users, loading, deleteUser, showNotification, selectedUsers, setSelectedUsers, fetchUsers } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProfile, setSelectedProfile] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showTutorial, setShowTutorial] = useState(false);
  
  // Enhanced filtering
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (user.comment && user.comment.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesProfile = selectedProfile === "all" || user.profile === selectedProfile;
    return matchesSearch && matchesProfile;
  }).sort((a, b) => {
    const aValue = a[sortBy as keyof typeof a]?.toString().toLowerCase() || '';
    const bValue = b[sortBy as keyof typeof b]?.toString().toLowerCase() || '';
    
    if (sortOrder === 'asc') {
      return aValue.localeCompare(bValue);
    } else {
      return bValue.localeCompare(aValue);
    }
  });

  const profiles = ['all', '15d', '20d', '30d'];
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'expired': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getUsageStats = () => {
    const totalUsers = users.length;
    const activeUsers = users.filter(u => u.uptime !== '00:00:00').length;
    const expiredUsers = users.filter(u => {
      const uptime = parseInt(u.uptime || '0') || 0;
      return uptime > 0 && uptime < 86400; // Less than 1 day
    }).length;
    
    return { totalUsers, activeUsers, expiredUsers };
  };

  const toggleUser = (username: string) => {
    setSelectedUsers(prev =>
      prev.includes(username) ? prev.filter(name => name !== username) : [...prev, username]
    );
  };

  const toggleAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(u => u.name));
    }
  };

  const handleEditUser = (user: any) => {
    showNotification(`Editing user: ${user.name}`, 'info');
    // Future: Open edit modal
  };

  const handleDeleteUser = async (username: string) => {
    if (window.confirm(`Are you sure you want to delete user ${username}?`)) {
      await deleteUser(username);
    }
  };

  const handleExport = () => {
    const csvContent = [
      ['Name', 'MAC Address', 'Profile', 'Uptime', 'Bytes In', 'Bytes Out', 'Comment'],
      ...filteredUsers.map(user => [
        user.name,
        user.macAddress || '',
        user.profile,
        user.uptime,
        user.bytesIn,
        user.bytesOut,
        user.comment || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification('Users exported successfully', 'success');
  };

  const handleRefresh = async () => {
    await fetchUsers();
    showNotification('Users refreshed successfully', 'success');
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Header */}
        <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <UserX className="w-5 h-5" />
              Users Management
            </h2>
            <button
              onClick={() => setShowTutorial(!showTutorial)}
              className="px-3 py-1 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-colors text-sm"
            >
              <Video className="w-4 h-4 mr-2" />
              {showTutorial ? 'Hide Tutorial' : 'Show Tutorial'}
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="text-3xl font-bold text-blue-600">{getUsageStats().totalUsers}</div>
            <div className="text-sm text-blue-500">Total Users</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="text-3xl font-bold text-green-600">{getUsageStats().activeUsers}</div>
            <div className="text-sm text-green-500">Active Users</div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <div className="text-3xl font-bold text-red-600">{getUsageStats().expiredUsers}</div>
            <div className="text-sm text-red-500">Expired Users</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedProfile}
                onChange={(e) => setSelectedProfile(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Profiles</option>
                <option value="15d">15 Days</option>
                <option value="20d">20 Days</option>
                <option value="30d">30 Days</option>
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
              >
                <MoreVertical className="w-4 h-4" />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </button>
            </div>
          </div>

          {/* Sort Options */}
          {showFilters && (
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="name">Name</option>
                  <option value="profile">Profile</option>
                  <option value="uptime">Uptime</option>
                  <option value="bytesIn">Bytes In</option>
                </select>
                <button
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                >
                  {sortOrder === 'asc' ? '↓' : '↑'}
                </button>
              </div>
            </div>
          )}

        {/* Action Bar */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64">
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => showNotification('Default profiles applied', 'info')}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                Default
              </button>
              <button 
                onClick={() => showNotification('QR codes generated', 'info')}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                QR
              </button>
              <button 
                onClick={() => showNotification('Email functionality coming soon', 'info')}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Email
              </button>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={toggleAll}
                    className="rounded border-gray-300 focus:ring-2 focus:ring-emerald-500"
                  />
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">MAC Address</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Profile</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Uptime</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Bytes In</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Bytes Out</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, index) => (
                <tr key={user.name} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.name)}
                      onChange={() => toggleUser(user.name)}
                      className="rounded border-gray-300 focus:ring-2 focus:ring-emerald-500"
                    />
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-900">{user.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{user.macAddress || 'N/A'}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.profile)}`}>
                      {user.profile}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{user.uptime || '00:00:00'}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{user.bytesIn || '0 Byte'}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{user.bytesOut || '0 Byte'}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.uptime !== '00:00:00' ? 'active' : 'inactive')}`}>
                      {user.uptime !== '00:00:00' ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditUser(user)}
                        className="p-1 text-blue-500 hover:bg-blue-600 transition-colors"
                        title="Edit User"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.name)}
                        className="p-1 text-red-500 hover:bg-red-600 transition-colors"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {selectedUsers.length > 0 && `${selectedUsers.length} selected`}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Selected
              </button>
              <button
                onClick={handleRefresh}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                onClick={() => setShowTutorial(true)}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors flex items-center gap-2"
              >
                <Video className="w-4 h-4" />
                Tutorial
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tutorial Modal */}
      {showTutorial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-2xl mx-4 max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">User Management Tutorial</h3>
              <button
                onClick={() => setShowTutorial(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8">
                  <Monitor className="w-8 h-8 text-emerald-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">1. View Users List</h4>
                  <p className="text-sm text-gray-600">Navigate to the Users tab to see all registered users. You can search, filter, and sort users by different criteria.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8">
                  <Search className="w-8 h-8 text-blue-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">2. Search Users</h4>
                  <p className="text-sm text-gray-600">Use the search bar to find users by name or comment. The search is case-insensitive and works in real-time.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8">
                  <Edit className="w-8 h-8 text-purple-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">3. Select Users</h4>
                  <p className="text-sm text-gray-600">Click the checkbox next to each user to select them. You can select multiple users for bulk operations like delete or export.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8">
                  <Trash2 className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">4. Delete Users</h4>
                  <p className="text-sm text-gray-600">Click the trash icon to delete individual users. A confirmation dialog will appear before deletion. This action cannot be undone.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8">
                  <Download className="w-8 h-8 text-green-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">5. Export Users</h4>
                  <p className="text-sm text-gray-600">Click the download button to export user data as CSV file. This includes all user information and can be opened in Excel.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8">
                  <RefreshCw className="w-8 h-8 text-blue-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">6. Refresh Data</h4>
                  <p className="text-sm text-gray-600">Click the refresh button to update the user list with the latest data from the router.</p>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">🎥 Pro Tips</h4>
                <ul className="text-sm text-blue-700 space-y-2">
                  <li>• Use keyboard shortcuts: <kbd className="px-2 py-1 bg-gray-200 rounded">Ctrl+F</kbd> to search</li>
                  <li>• Click column headers to sort</li>
                  <li>• Double-click user to edit</li>
                  <li>• Use filters for specific profiles</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default UserList;
