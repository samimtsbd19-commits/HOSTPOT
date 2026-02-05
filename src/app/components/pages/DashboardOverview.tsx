import { useState, useEffect } from "react";
import {
  Calendar,
  Server,
  Cpu,
  HardDrive,
  Wifi,
  TrendingUp,
  Clock,
  Moon,
  Sun,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function DashboardOverview() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const trafficData = [
    { time: "15:16", tx: 1.5, rx: 0.2 },
    { time: "15:17", tx: 2.8, rx: 0.5 },
    { time: "15:18", tx: 7.13, rx: 1.2 },
    { time: "15:19", tx: 5.2, rx: 0.8 },
    { time: "15:20", tx: 3.1, rx: 0.4 },
    { time: "15:21", tx: 2.38, rx: 0.3 },
    { time: "15:22", tx: 4.2, rx: 0.7 },
    { time: "15:23", tx: 6.8, rx: 1.1 },
    { time: "15:24", tx: 5.5, rx: 0.9 },
    { time: "15:25", tx: 4.77, rx: 0.6 },
    { time: "15:26", tx: 6.3, rx: 1.0 },
  ];

  const logData = [
    {
      time: "14:55:08",
      user: "isa27",
      ip: "10.1.30.49",
      message: "log in by cookie",
      type: "success",
    },
    {
      time: "14:54:17",
      user: "vmm3465",
      ip: "10.1.40.244",
      message: "login failed invalid username or password",
      type: "error",
    },
    {
      time: "14:54:15",
      user: "vmm3465",
      ip: "10.1.40.244",
      message: "log in by http-chap",
      type: "success",
    },
    {
      time: "14:54:13",
      user: "vmm3465",
      ip: "10.1.40.244",
      message: "login failed invalid username or password",
      type: "error",
    },
  ];

  const bgClass = darkMode ? "bg-slate-900" : "bg-slate-50";
  const cardBg = darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-100";
  const textPrimary = darkMode ? "text-white" : "text-gray-900";
  const textSecondary = darkMode ? "text-slate-400" : "text-gray-600";
  const chartBg = darkMode ? "#1e293b" : "#ffffff";
  const chartGridColor = darkMode ? "#475569" : "#e5e7eb";
  const chartTextColor = darkMode ? "#94a3b8" : "#6b7280";

  return (
    <div className={`space-y-6 ${bgClass} p-6 min-h-screen`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-3xl font-bold ${textPrimary} mb-2`}>Dashboard</h1>
          <p className={textSecondary}>Network & System Overview</p>
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2 rounded-lg ${
            darkMode
              ? "bg-slate-700 text-yellow-400 hover:bg-slate-600"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          } transition-all`}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      {/* Top Stats Cards - 4 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1 - Blue */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Wifi className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold opacity-90">Active</span>
            </div>
            <p className="text-4xl font-bold mb-1">13</p>
            <p className="text-sm opacity-90 font-medium mb-3">Hotspot Active</p>
            <div className="flex items-center gap-1 text-xs opacity-90">
              <TrendingUp className="w-3 h-3" />
              <span>+12% from last week</span>
            </div>
          </div>
        </div>

        {/* Card 2 - Purple */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Wifi className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold opacity-90">Total</span>
            </div>
            <p className="text-4xl font-bold mb-1">206</p>
            <p className="text-sm opacity-90 font-medium mb-3">Hotspot Users</p>
            <div className="flex items-center gap-1 text-xs opacity-90">
              <TrendingUp className="w-3 h-3" />
              <span>+8% from last month</span>
            </div>
          </div>
        </div>

        {/* Card 3 - Green */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Wifi className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold opacity-90">Today</span>
            </div>
            <p className="text-4xl font-bold mb-1">10K</p>
            <p className="text-sm opacity-90 font-medium mb-3">Revenue</p>
            <div className="text-xs opacity-90">
              <span>Monthly: $933,000</span>
            </div>
          </div>
        </div>

        {/* Card 4 - Orange */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold opacity-90">Load</span>
            </div>
            <p className="text-4xl font-bold mb-1">8%</p>
            <p className="text-sm opacity-90 font-medium mb-3">CPU Usage</p>
            <div className="text-xs opacity-90">
              <span>Memory: 201.35 MiB free</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section - Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* System Date & Time */}
        <div className={`${cardBg} rounded-2xl shadow-sm p-6 border hover:shadow-md transition-all`}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className={`font-semibold ${textPrimary} mb-3`}>System Date & Time</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className={textSecondary}>Date:</span>
                  <span className={`font-medium ${textPrimary}`}>
                    {currentTime.toLocaleDateString("en-GB")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={textSecondary}>Time:</span>
                  <span className={`font-medium ${textPrimary}`}>
                    {currentTime.toLocaleTimeString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={textSecondary}>Uptime:</span>
                  <span className="font-medium text-green-600">2w 4d 23:42:55</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Board Information */}
        <div className={`${cardBg} rounded-2xl shadow-sm p-6 border hover:shadow-md transition-all`}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Server className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className={`font-semibold ${textPrimary} mb-3`}>Board Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className={textSecondary}>Board:</span>
                  <span className={`font-medium ${textPrimary}`}>HEX S</span>
                </div>
                <div className="flex justify-between">
                  <span className={textSecondary}>Model:</span>
                  <span className={`font-medium ${textPrimary}`}>RB760iGS</span>
                </div>
                <div className="flex justify-between">
                  <span className={textSecondary}>Router OS:</span>
                  <span className={`font-medium ${textPrimary}`}>6.43.4</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* System Resources */}
        <div className={`${cardBg} rounded-2xl shadow-sm p-6 border hover:shadow-md transition-all`}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className={`font-semibold ${textPrimary} mb-3`}>System Resources</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className={textSecondary}>CPU Load:</span>
                  <span className="font-medium text-orange-600">8%</span>
                </div>
                <div className="flex justify-between">
                  <span className={textSecondary}>Memory:</span>
                  <span className={`font-medium ${textPrimary}`}>201.35 MiB</span>
                </div>
                <div className="flex justify-between">
                  <span className={textSecondary}>Free HDD:</span>
                  <span className={`font-medium ${textPrimary}`}>5.33 MiB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Traffic and Log Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Traffic Chart */}
        <div className={`lg:col-span-2 ${cardBg} rounded-2xl shadow-sm p-6 border`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className={`text-lg font-semibold ${textPrimary}`}>Network Traffic</h2>
              <p className={`text-sm ${textSecondary}`}>Interface ether1-wan</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className={textSecondary}>Upload</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className={textSecondary}>Download</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trafficData}>
              <defs>
                <linearGradient id="colorTx" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorRx" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={chartGridColor} />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 12, fill: chartTextColor }}
                stroke={chartGridColor}
              />
              <YAxis
                tick={{ fontSize: 12, fill: chartTextColor }}
                stroke={chartGridColor}
                label={{
                  value: "Mbps",
                  angle: -90,
                  position: "insideLeft",
                  style: { fill: chartTextColor, fontSize: 12 },
                }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: chartBg,
                  border: `1px solid ${chartGridColor}`,
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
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
                stroke="#a855f7"
                strokeWidth={2}
                fill="url(#colorRx)"
                name="Download"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Activity Log */}
        <div className={`${cardBg} rounded-2xl shadow-sm p-6 border`}>
          <h2 className={`text-lg font-semibold ${textPrimary} mb-4`}>Activity Log</h2>
          <div className="space-y-3">
            {logData.map((log, index) => (
              <div key={index} className={`pb-3 border-b ${darkMode ? "border-slate-700" : "border-gray-100"} last:border-0`}>
                <div className="flex items-start gap-3">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      log.type === "success" ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className={`text-sm font-medium ${textPrimary} truncate`}>
                        {log.user}
                      </p>
                      <span className={`text-xs ${textSecondary} flex-shrink-0`}>
                        {log.time}
                      </span>
                    </div>
                    <p className={`text-xs ${textSecondary} truncate`}>{log.message}</p>
                    <p className={`text-xs ${darkMode ? "text-slate-500" : "text-gray-400"} mt-1`}>{log.ip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
            View All Logs →
          </button>
        </div>
      </div>
    </div>
  );
}