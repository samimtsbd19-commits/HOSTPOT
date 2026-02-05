import { useState, useEffect } from "react";
import {
  Wifi,
  Users,
  Activity,
  DollarSign,
  Router,
  HardDrive,
  RefreshCw,
  Trash2,
  Database,
  Play,
  BarChart3,
  Settings,
  TestTube,
  UserPlus,
  TrendingUp,
  Server,
  Cpu
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { useApp } from "../context/AppContext";
import { ROUTER_DEFAULTS } from "../constants";

export function MainDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { 
    routerStats, 
    routerIdentity,
    routerInterfaces,
    users, 
    trafficData, 
    loading, 
    isConnected,
    testConnection,
    rebootRouter,
    getRouterIdentity,
    getRouterInterfaces,
    fetchUsers,
    fetchTrafficData,
    showNotification,
    clearAllData,
    refreshAllData,
    exportDatabase,
    importDatabase 
  } = useApp();

  const stats = {
    activeVouchers: users.filter(u => u.uptime !== '00:00:00').length,
    totalVouchers: users.length,
    activeUsers: users.filter(u => u.uptime !== '00:00:00').length,
    totalUsers: users.length,
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isConnected) {
      fetchUsers();
      fetchTrafficData();
    }
  }, [isConnected]);

  return (
    <div className="p-6 space-y-6 bg-gray-50">
      {/* System Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* System Date & Time */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-emerald-100 rounded-lg">
              <Activity className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm text-gray-600 mb-2">System date & time</h3>
              <p className="font-semibold text-gray-900">
                {currentTime.toLocaleDateString("en-GB")} {currentTime.toLocaleTimeString()}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Uptime: {routerStats?.uptime || '-'}
              </p>
            </div>
          </div>
        </div>

        {/* Board Info */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Server className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm text-gray-600 mb-2">Router Information</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Router Name:</span>
                  <span className="font-semibold text-gray-900">{routerIdentity?.name || 'MikroTik Router'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Admin IP:</span>
                  <span className="font-semibold text-gray-900">{ROUTER_DEFAULTS.host}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Board Name:</span>
                  <span className="font-semibold text-gray-900">{routerStats?.boardName || '-'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Model:</span>
                  <span className="font-semibold text-gray-900">{routerIdentity?.board || '-'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Router OS:</span>
                  <span className="font-semibold text-gray-900">{routerStats?.version || '-'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Uptime:</span>
                  <span className="font-semibold text-gray-900">{routerStats?.uptime || '-'}</span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  isConnected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {isConnected ? 'Connected' : 'Disconnected'}
                </span>
                <button
                  onClick={testConnection}
                  disabled={loading}
                  className="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 disabled:opacity-50 flex items-center gap-1"
                >
                  <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                  Test Connection
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* System Resources */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Cpu className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm text-gray-600 mb-2">System Resources</h3>
              <p className="text-sm text-gray-700">
                CPU Load: {routerStats?.cpuLoad || 0}%
              </p>
              <p className="text-sm text-gray-700">
                Free Memory: {routerStats?.freeMemory?.toFixed(2) || '-'} MiB
              </p>
              <p className="text-sm text-gray-700">
                Free HDD: {routerStats?.freeHdd?.toFixed(2) || '-'} MiB
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-emerald-600" />
          System Controls
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Router Management */}
          <button
            onClick={getRouterIdentity}
            disabled={loading}
            className="p-4 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-2"
          >
            <Server className="w-6 h-6" />
            <span className="text-sm font-medium">Router Identity</span>
          </button>

          {/* View Interfaces */}
          <button
            onClick={getRouterInterfaces}
            disabled={loading}
            className="p-4 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-2"
          >
            <Server className="w-6 h-6" />
            <span className="text-sm font-medium">View Interfaces</span>
          </button>

          {/* Reboot Router */}
          <button
            onClick={rebootRouter}
            disabled={loading}
            className="p-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-2"
          >
            <RefreshCw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
            <span className="text-sm font-medium">Reboot Router</span>
          </button>

          {/* Test Connection */}
          <button
            onClick={testConnection}
            disabled={loading}
            className="p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-2"
          >
            <TestTube className="w-6 h-6" />
            <span className="text-sm font-medium">Test Connection</span>
          </button>

          {/* Refresh All Data */}
          <button
            onClick={refreshAllData}
            disabled={loading}
            className="p-4 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-2"
          >
            <RefreshCw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
            <span className="text-sm font-medium">Refresh All</span>
          </button>

          {/* Clear All Data */}
          <button
            onClick={() => {
              if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
                clearAllData();
              }
            }}
            disabled={loading}
            className="p-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-2"
          >
            <Trash2 className="w-6 h-6" />
            <span className="text-sm font-medium">Clear All Data</span>
          </button>

          {/* Export Database */}
          <button
            onClick={exportDatabase}
            disabled={loading}
            className="p-4 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center gap-2"
          >
            <Database className="w-6 h-6" />
            <span className="text-sm font-medium">Export DB</span>
          </button>

          {/* Import Database */}
          <label className="p-4 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors cursor-pointer flex flex-col items-center gap-2">
            <Database className="w-6 h-6" />
            <span className="text-sm font-medium">Import DB</span>
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  importDatabase(file);
                }
              }}
            />
          </label>

          {/* Generate Users */}
          <button
            onClick={() => window.location.href = '/generate-user'}
            className="p-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex flex-col items-center gap-2"
          >
            <UserPlus className="w-6 h-6" />
            <span className="text-sm font-medium">Generate Users</span>
          </button>

          {/* View Analytics */}
          <button
            onClick={() => window.location.href = '/analytics'}
            className="p-4 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors flex flex-col items-center gap-2"
          >
            <BarChart3 className="w-6 h-6" />
            <span className="text-sm font-medium">Analytics</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Wifi className="w-5 h-5 text-emerald-600" />
          Hotspot Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-500 text-white rounded-lg p-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{stats.activeVouchers}</div>
              <div className="text-sm opacity-90 mb-1">Active Vouchers</div>
              <div className="text-xs opacity-75 flex items-center justify-center gap-1">
                <Wifi className="w-4 h-4" />
                Hotspot Active
              </div>
            </div>
          </div>

          <div className="bg-emerald-500 text-white rounded-lg p-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{stats.totalVouchers}</div>
              <div className="text-sm opacity-90 mb-1">Total Vouchers</div>
              <div className="text-xs opacity-75 flex items-center justify-center gap-1">
                <Users className="w-4 h-4" />
                Hotspot User
              </div>
            </div>
          </div>

          <div className="bg-amber-500 text-white rounded-lg p-6">
            <button
              onClick={() => window.location.href = '/generate-user'}
              className="w-full h-full flex flex-col items-center justify-center hover:bg-amber-600 rounded-lg transition-colors"
            >
              <div className="flex items-center justify-center mb-2">
                <UserPlus className="w-12 h-12" />
              </div>
              <div className="text-sm opacity-90 mb-1">Add</div>
              <div className="text-xs opacity-75 flex items-center justify-center gap-1">
                <Users className="w-4 h-4" />
                Hotspot User
              </div>
            </button>
          </div>

          <div className="bg-rose-500 text-white rounded-lg p-6">
            <button
              onClick={() => window.location.href = '/generate-user'}
              className="w-full h-full flex flex-col items-center justify-center hover:bg-rose-600 rounded-lg transition-colors"
            >
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-12 h-12" />
              </div>
              <div className="text-sm opacity-90 mb-1">Generate</div>
              <div className="text-xs opacity-75 flex items-center justify-center gap-1">
                <Users className="w-4 h-4" />
                Hotspot User
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Income Info */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm text-gray-600">Income</h3>
            <p className="text-lg font-semibold text-gray-900">
              Today: $0.00
            </p>
            <p className="text-sm text-gray-500">
              This month: $0.00
            </p>
          </div>
          <div className="p-4 bg-emerald-100 rounded-lg">
            <DollarSign className="w-8 h-8 text-emerald-600" />
          </div>
        </div>
      </div>

      {/* Traffic Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-600" />
          Traffic - Interface ether1
        </h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="download"
                stackId="1"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.6}
                name="Download (kbps)"
              />
              <Area
                type="monotone"
                dataKey="upload"
                stackId="2"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.6}
                name="Upload (kbps)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hotspot Log */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 bg-emerald-500 text-white px-4 py-2 rounded">
          Hotspot Log
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Time
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Users (IP)
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Messages
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td colSpan={3} className="py-6 px-4 text-center text-sm text-gray-500">
                  No logs available. Connect to MikroTik to view hotspot logs.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
