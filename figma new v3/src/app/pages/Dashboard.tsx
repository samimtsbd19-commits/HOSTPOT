import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Server,
  Cpu,
  HardDrive,
  DollarSign,
  Wifi,
  Users,
  UserPlus,
  UserCheck,
  TrendingUp,
  Activity,
  Zap,
  Globe,
  BarChart3,
  AlertCircle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const trafficData = [
    { time: "00:00", tx: 2.4, rx: 1.2 },
    { time: "04:00", tx: 3.5, rx: 1.8 },
    { time: "08:00", tx: 6.2, rx: 3.1 },
    { time: "12:00", tx: 8.1, rx: 4.5 },
    { time: "16:00", tx: 5.8, rx: 2.9 },
    { time: "20:00", tx: 4.3, rx: 2.1 },
  ];

  const bandwidthData = [
    { name: "Upload", value: 45, color: "#3b82f6" },
    { name: "Download", value: 55, color: "#8b5cf6" },
  ];

  const userStats = [
    { label: "Active", value: 450, change: "+12%", positive: true },
    { label: "Inactive", value: 280, change: "-5%", positive: false },
    { label: "Pending", value: 65, change: "+3%", positive: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="p-6 lg:p-8 space-y-6">
        
        {/* Header with Title and Refresh */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Dashboard</h1>
            <p className="text-slate-600">Network & System Overview</p>
          </div>
          <button
            onClick={handleRefresh}
            className={`flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:shadow-md transition-all duration-300 ${
              refreshing ? "opacity-50" : ""
            }`}
            disabled={refreshing}
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            <span className="text-sm font-medium text-slate-700">Refresh</span>
          </button>
        </div>

        {/* Primary Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Total Users */}
          <div className="group bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:border-slate-300 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="text-green-600 text-xs font-bold bg-green-50 px-2.5 py-1 rounded-full">+12%</span>
            </div>
            <h3 className="text-slate-600 text-sm font-medium mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-slate-900 mb-3">2,450</p>
            <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
              <ArrowUpRight className="w-3 h-3" />
              <span>vs last month</span>
            </div>
          </div>

          {/* Active Sessions */}
          <div className="group bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:border-slate-300 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Wifi className="w-6 h-6 text-white" />
              </div>
              <span className="text-green-600 text-xs font-bold bg-green-50 px-2.5 py-1 rounded-full">+8%</span>
            </div>
            <h3 className="text-slate-600 text-sm font-medium mb-2">Active Sessions</h3>
            <p className="text-3xl font-bold text-slate-900 mb-3">847</p>
            <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
              <ArrowUpRight className="w-3 h-3" />
              <span>currently online</span>
            </div>
          </div>

          {/* Network Uptime */}
          <div className="group bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:border-slate-300 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-green-600 text-xs font-bold bg-green-50 px-2.5 py-1 rounded-full">99.9%</span>
            </div>
            <h3 className="text-slate-600 text-sm font-medium mb-2">Network Uptime</h3>
            <p className="text-3xl font-bold text-slate-900 mb-3">18d 14h</p>
            <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
              <CheckCircle className="w-3 h-3" />
              <span>running stable</span>
            </div>
          </div>

          {/* Bandwidth Usage */}
          <div className="group bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-lg hover:border-slate-300 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <span className="text-orange-600 text-xs font-bold bg-orange-50 px-2.5 py-1 rounded-full">68%</span>
            </div>
            <h3 className="text-slate-600 text-sm font-medium mb-2">Bandwidth Usage</h3>
            <p className="text-3xl font-bold text-slate-900 mb-3">6.8 TB</p>
            <div className="flex items-center gap-1 text-orange-600 text-xs font-medium">
              <ArrowUpRight className="w-3 h-3" />
              <span>of 10 TB limit</span>
            </div>
          </div>
        </div>

        {/* Secondary Stats - User Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {userStats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
                <div className={`text-sm font-bold px-3 py-1.5 rounded-lg ${
                  stat.positive 
                    ? "bg-green-50 text-green-700" 
                    : "bg-red-50 text-red-700"
                }`}>
                  {stat.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Traffic Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Network Traffic</h2>
                <p className="text-sm text-slate-500 mt-1">Last 24 hours</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-xs font-medium text-slate-600">Upload</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                  <span className="text-xs font-medium text-slate-600">Download</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={trafficData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTx" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRx" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="time" tick={{ fontSize: 12, fill: "#94a3b8" }} stroke="none" />
                <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} stroke="none" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    boxShadow: "0 10px 25px -5px rgb(0 0 0 / 0.1)",
                  }}
                  labelStyle={{ color: "#f1f5f9" }}
                />
                <Area
                  type="monotone"
                  dataKey="tx"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#colorTx)"
                  name="Upload"
                />
                <Area
                  type="monotone"
                  dataKey="rx"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fill="url(#colorRx)"
                  name="Download"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6">System Status</h2>
            <div className="space-y-4">
              {[
                { label: "CPU Usage", value: 32, color: "from-blue-500 to-blue-600" },
                { label: "Memory Usage", value: 58, color: "from-purple-500 to-purple-600" },
                { label: "Disk Usage", value: 71, color: "from-orange-500 to-orange-600" },
                { label: "Network Load", value: 45, color: "from-emerald-500 to-emerald-600" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">{item.label}</span>
                    <span className="text-sm font-bold text-slate-900">{item.value}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${item.color} transition-all duration-500`}
                      style={{ width: `${item.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Date & Time */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-slate-900">System Time</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Date</span>
                <span className="text-sm font-semibold text-slate-900">{currentTime.toLocaleDateString("en-GB")}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Time</span>
                <span className="text-sm font-semibold text-slate-900">{currentTime.toLocaleTimeString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Uptime</span>
                <span className="text-sm font-semibold text-green-600">18d 14h 32m</span>
              </div>
            </div>
          </div>

          {/* Server Information */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Server className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-slate-900">Server Info</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Board</span>
                <span className="text-sm font-semibold text-slate-900">MikroTik HEX S</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Model</span>
                <span className="text-sm font-semibold text-slate-900">RB760iGS</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Router OS</span>
                <span className="text-sm font-semibold text-slate-900">v7.10.1</span>
              </div>
            </div>
          </div>

          {/* Resources */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-slate-900">Resources</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">CPU Load</span>
                <span className="text-sm font-semibold text-slate-900">32%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Memory Free</span>
                <span className="text-sm font-semibold text-slate-900">2.1 GB</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Storage Free</span>
                <span className="text-sm font-semibold text-slate-900">8.5 GB</span>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 active:scale-95">
              Reboot System
            </button>
            <button className="px-4 py-2.5 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 active:scale-95">
              View Reports
            </button>
            <button className="px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-medium hover:shadow-lg hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 active:scale-95">
              Configure Network
            </button>
            <button className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium hover:shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 active:scale-95">
              Export Data
            </button>
            <button className="px-4 py-2.5 bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-lg font-medium hover:shadow-lg hover:from-slate-600 hover:to-slate-700 transition-all duration-300 active:scale-95">
              System Settings
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}