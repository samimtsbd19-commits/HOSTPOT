import { useState, useEffect } from "react";
import {
  Wifi,
  Users,
  Signal,
  Activity,
  TrendingUp,
  Globe,
  Clock,
  Moon,
  Sun,
  MapPin,
  Zap,
} from "lucide-react";

interface ActiveHotspot {
  id: string;
  name: string;
  location: string;
  activeUsers: number;
  maxUsers: number;
  signal: number;
  uptime: string;
  bandwidth: string;
  status: "active" | "warning" | "offline";
}

interface UserSession {
  id: string;
  username: string;
  device: string;
  connectedTime: string;
  dataUsed: string;
  ip: string;
  signal: number;
}

export default function HotspotActive() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedHotspot, setSelectedHotspot] = useState<string>("hs001");

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock data for active hotspots
  const hotspots: ActiveHotspot[] = [];

  // Mock user session data
  const userSessions: UserSession[] = [];

  const selected = hotspots.find((h) => h.id === selectedHotspot);

  const bgClass = darkMode ? "bg-slate-900" : "bg-slate-50";
  const cardBg = darkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-100";
  const textPrimary = darkMode ? "text-white" : "text-gray-900";
  const textSecondary = darkMode ? "text-slate-400" : "text-gray-600";
  const badgeBg = darkMode ? "bg-slate-700" : "bg-gray-100";

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-600 border-green-200";
      case "warning":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-200";
      case "offline":
        return "bg-red-500/10 text-red-600 border-red-200";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-200";
    }
  };

  const getSignalColor = (signal: number) => {
    if (signal >= 80) return "text-green-500";
    if (signal >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className={`space-y-6 ${bgClass} p-6 min-h-screen`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-3xl font-bold ${textPrimary} mb-2`}>
            Active Hotspots
          </h1>
          <p className={textSecondary}>Real-time monitoring & user sessions</p>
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

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`${cardBg} rounded-xl p-4 border`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${textSecondary}`}>Total Hotspots</p>
              <p className={`text-2xl font-bold ${textPrimary}`}>{hotspots.length}</p>
            </div>
            <Wifi className={`w-8 h-8 ${textSecondary}`} />
          </div>
        </div>
        <div className={`${cardBg} rounded-xl p-4 border`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${textSecondary}`}>Active Users</p>
              <p className={`text-2xl font-bold ${textPrimary}`}>
                {hotspots.reduce((sum, h) => sum + h.activeUsers, 0)}
              </p>
            </div>
            <Users className={`w-8 h-8 ${textSecondary}`} />
          </div>
        </div>
        <div className={`${cardBg} rounded-xl p-4 border`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${textSecondary}`}>Total Bandwidth</p>
              <p className={`text-2xl font-bold ${textPrimary}`}>
                {hotspots.reduce((sum, h) => sum + parseInt(h.bandwidth), 0)} Mbps
              </p>
            </div>
            <Zap className={`w-8 h-8 ${textSecondary}`} />
          </div>
        </div>
        <div className={`${cardBg} rounded-xl p-4 border`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${textSecondary}`}>Online Status</p>
              <p className={`text-2xl font-bold text-green-500`}>
                {hotspots.filter(h => h.status !== "offline").length}/{hotspots.length}
              </p>
            </div>
            <Activity className={`w-8 h-8 text-green-500`} />
          </div>
        </div>
      </div>

      {/* Hotspots List */}
      <div className={`${cardBg} rounded-2xl shadow-sm p-6 border`}>
        <h2 className={`text-lg font-semibold ${textPrimary} mb-4`}>Hotspot List</h2>
        {hotspots.length === 0 ? (
          <div className={`text-center py-12 ${textSecondary}`}>
            <p className="text-lg font-medium mb-2">No hotspots configured</p>
            <p className="text-sm">Add hotspots from MikroTik settings to manage them here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {hotspots.map((hotspot) => (
            <div
              key={hotspot.id}
              onClick={() => setSelectedHotspot(hotspot.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedHotspot === hotspot.id
                  ? `${darkMode ? "bg-slate-700 border-blue-500" : "bg-blue-50 border-blue-500"}`
                  : `hover:${darkMode ? "bg-slate-700" : "bg-gray-50"}`
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className={`font-semibold ${textPrimary}`}>{hotspot.name}</h3>
                    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getStatusColor(hotspot.status)}`}>
                      {hotspot.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span className={textSecondary}>{hotspot.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span className={textSecondary}>Uptime: {hotspot.uptime}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className={`text-sm font-semibold ${textPrimary}`}>
                    {hotspot.activeUsers}/{hotspot.maxUsers} Users
                  </div>
                  <div className="w-24 h-2 bg-gray-300 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                      style={{ width: `${(hotspot.activeUsers / hotspot.maxUsers) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 mt-3 pt-3 border-t border-gray-200 dark:border-slate-700">
                <div className="text-sm">
                  <span className={textSecondary}>Signal: </span>
                  <span className={`font-semibold ${getSignalColor(hotspot.signal)}`}>
                    {hotspot.signal}%
                  </span>
                </div>
                <div className="text-sm">
                  <span className={textSecondary}>Bandwidth: </span>
                  <span className={`font-semibold ${textPrimary}`}>{hotspot.bandwidth}</span>
                </div>
              </div>
            </div>
          ))}
          </div>
        )}

      {/* Selected Hotspot Details & User Sessions */}
      {selected && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hotspot Details */}
          <div className={`lg:col-span-1 ${cardBg} rounded-2xl shadow-sm p-6 border`}>
            <h3 className={`text-lg font-semibold ${textPrimary} mb-4`}>
              {selected.name} Details
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 rounded-lg bg-blue-500/10">
                <span className={textSecondary}>Active Users</span>
                <span className="text-2xl font-bold text-blue-600">
                  {selected.activeUsers}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-purple-500/10">
                <span className={textSecondary}>Signal Strength</span>
                <span className={`text-2xl font-bold ${getSignalColor(selected.signal)}`}>
                  {selected.signal}%
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-green-500/10">
                <span className={textSecondary}>Total Bandwidth</span>
                <span className="text-xl font-bold text-green-600">
                  {selected.bandwidth}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-orange-500/10">
                <span className={textSecondary}>Uptime</span>
                <span className="text-sm font-bold text-orange-600">
                  {selected.uptime}
                </span>
              </div>
              <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                Configure Hotspot
              </button>
            </div>
          </div>

          {/* User Sessions */}
          <div className={`lg:col-span-2 ${cardBg} rounded-2xl shadow-sm p-6 border`}>
            <h3 className={`text-lg font-semibold ${textPrimary} mb-4`}>
              Connected Users ({userSessions.length})
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {userSessions.map((session) => (
                <div
                  key={session.id}
                  className={`p-4 rounded-lg border ${badgeBg} hover:shadow-md transition-all`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className={`font-semibold ${textPrimary}`}>
                        {session.username}
                      </p>
                      <p className={`text-sm ${textSecondary}`}>{session.device}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-semibold ${getSignalColor(session.signal)}`}>
                        ●{" "}
                        {session.signal >= 80
                          ? "Excellent"
                          : session.signal >= 50
                            ? "Good"
                            : "Fair"}
                      </p>
                      <p className={`text-xs ${textSecondary}`}>
                        {session.signal}% Signal
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className={textSecondary}>Time:</span>
                      <p className={`font-medium ${textPrimary}`}>
                        {session.connectedTime}
                      </p>
                    </div>
                    <div>
                      <span className={textSecondary}>Data:</span>
                      <p className={`font-medium ${textPrimary}`}>
                        {session.dataUsed}
                      </p>
                    </div>
                    <div>
                      <span className={textSecondary}>IP:</span>
                      <p className={`font-medium ${textPrimary}`}>
                        {session.ip}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}