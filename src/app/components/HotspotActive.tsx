import { useState } from "react";
import { Wifi, UserX, RefreshCw } from "lucide-react";
import { useApp } from "../context/AppContext";

export function HotspotActive() {
  const { sessions, loading, disconnectUser, fetchSessions, showNotification } = useApp();
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const toggleUser = (username: string) => {
    setSelectedUsers(prev =>
      prev.includes(username) ? prev.filter(name => name !== username) : [...prev, username]
    );
  };

  const handleDisconnectUser = async (username: string) => {
    if (window.confirm(`Are you sure you want to disconnect user ${username}?`)) {
      await disconnectUser(username);
    }
  };

  const handleDisconnectSelected = async () => {
    if (selectedUsers.length === 0) return;
    
    if (window.confirm(`Are you sure you want to disconnect ${selectedUsers.length} selected users?`)) {
      for (const username of selectedUsers) {
        await disconnectUser(username);
      }
      setSelectedUsers([]);
    }
  };

  const handleRefresh = async () => {
    await fetchSessions();
    showNotification('Sessions refreshed successfully', 'success');
  };

  const toggleAll = () => {
    if (selectedUsers.length === sessions.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(sessions.map(s => s.user));
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Header */}
        <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Wifi className="w-5 h-5" />
            Hotspot Active Sessions
          </h2>
          <button 
            onClick={handleRefresh}
            disabled={loading}
            className="p-2 hover:bg-emerald-600 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Stats */}
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-sm text-gray-600">Active Users: </span>
              <span className="text-lg font-semibold text-emerald-600">
                {sessions.length}
              </span>
            </div>
            <div>
              <span className="text-sm text-gray-600">Selected: </span>
              <span className="text-lg font-semibold text-blue-600">
                {selectedUsers.length}
              </span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === sessions.length && sessions.length > 0}
                    onChange={toggleAll}
                    className="rounded border-gray-300"
                  />
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Username
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  MAC Address
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  IP Address
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Uptime
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Bytes In
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Bytes Out
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session, index) => (
                <tr
                  key={session.user}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(session.user)}
                      onChange={() => toggleUser(session.user)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">
                    {session.user}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {session.mac}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {session.address}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {session.uptime}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {session.bytesIn}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {session.bytesOut}
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                      Active
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleDisconnectUser(session.user)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Disconnect User"
                    >
                      <UserX className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Total active sessions: {sessions.length}
            </p>
            <button
              onClick={handleDisconnectSelected}
              disabled={selectedUsers.length === 0 || loading}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <UserX className="w-4 h-4" />
              Disconnect Selected ({selectedUsers.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
