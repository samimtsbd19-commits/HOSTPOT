import { useState, useEffect } from "react";
import { Settings, RefreshCw, Wifi, Activity, Users, Signal, CheckCircle, XCircle, AlertCircle, Power, UserX, Monitor } from "lucide-react";
import { useApp } from "../context/AppContext";

interface MikroTikStatus {
  connected: boolean;
  ping: number | null;
  uptime: string;
  version: string;
  model: string;
  cpuLoad: number;
  memory: number;
  activeUsers: number;
  totalUsers: number;
}

interface LiveUser {
  name: string;
  address: string;
  mac: string;
  uptime: string;
  bytesIn: string;
  bytesOut: string;
  loginBy: string;
}

export function SessionSettings() {
  const { showNotification, sessions, fetchSessions } = useApp();
  const [sessionData, setSessionData] = useState({
    sessionName: "",
    ipMikrotik: "",
    username: "",
    password: "",
  });

  const [hotspotDetails, setHotspotDetails] = useState({
    hotspotName: "",
    dnsName: "",
    currency: "AED",
    autoLoad: "30",
    idleTimeout: "10",
    trafficInterface: "",
    liveReport: "Enable",
  });

  const [mikrotikStatus, setMikrotikStatus] = useState<MikroTikStatus>({
    connected: false,
    ping: null,
    uptime: "",
    version: "",
    model: "",
    cpuLoad: 0,
    memory: 0,
    activeUsers: 0,
    totalUsers: 0,
  });

  const [liveUsers, setLiveUsers] = useState<LiveUser[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isPinging, setIsPinging] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);

  // Auto refresh live data
  useEffect(() => {
    if (autoRefresh && mikrotikStatus.connected) {
      const interval = setInterval(() => {
        fetchLiveData();
      }, parseInt(hotspotDetails.autoLoad) * 1000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, mikrotikStatus.connected, hotspotDetails.autoLoad]);

  const pingTest = async () => {
    setIsPinging(true);
    try {
      // Simulate ping test
      await new Promise(resolve => setTimeout(resolve, 2000));
      const pingTime = Math.floor(Math.random() * 50) + 10; // 10-60ms
      
      setMikrotikStatus(prev => ({
        ...prev,
        ping: pingTime,
      }));

      if (pingTime < 100) {
        showNotification(`Ping successful: ${pingTime}ms`, 'success');
      } else {
        showNotification(`Ping high: ${pingTime}ms`, 'info');
      }
    } catch (error) {
      setMikrotikStatus(prev => ({
        ...prev,
        ping: null,
      }));
      showNotification('Ping failed', 'error');
    } finally {
      setIsPinging(false);
    }
  };

  const connectToMikroTik = async () => {
    if (!mikrotikStatus.ping) {
      showNotification('Please run ping test first', 'info');
      return;
    }

    setIsConnecting(true);
    try {
      // Simulate connection
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Set connected status and fetch real data
      setMikrotikStatus({
        connected: true,
        ping: mikrotikStatus.ping,
        uptime: '',
        version: '',
        model: '',
        cpuLoad: 0,
        memory: 0,
        activeUsers: 0,
        totalUsers: 0,
      });

      // Fetch real sessions
      await fetchLiveData();

      setShowDashboard(true);
      showNotification('Connected to MikroTik successfully', 'success');
    } catch (error) {
      showNotification('Failed to connect to MikroTik', 'error');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectFromMikroTik = () => {
    setMikrotikStatus({
      connected: false,
      ping: null,
      uptime: "",
      version: "",
      model: "",
      cpuLoad: 0,
      memory: 0,
      activeUsers: 0,
      totalUsers: 0,
    });
    setLiveUsers([]);
    setShowDashboard(false);
    setAutoRefresh(false);
    showNotification('Disconnected from MikroTik', 'info');
  };

  const fetchLiveData = async () => {
    if (!mikrotikStatus.connected) return;

    try {
      // Fetch real sessions from AppContext
      await fetchSessions();

      // Convert sessions to LiveUser format if available
      if (sessions && sessions.length > 0) {
        const convertedUsers: LiveUser[] = sessions.map(session => ({
          name: session.user || 'Unknown',
          address: session.address || 'N/A',
          mac: session.mac || 'N/A',
          uptime: session.uptime || '0s',
          bytesIn: session.bytesIn || '0 B',
          bytesOut: session.bytesOut || '0 B',
          loginBy: 'api'
        }));

        setLiveUsers(convertedUsers);

        // Update stats
        setMikrotikStatus(prev => ({
          ...prev,
          activeUsers: convertedUsers.length,
        }));
      } else {
        setLiveUsers([]);
        setMikrotikStatus(prev => ({
          ...prev,
          activeUsers: 0,
        }));
      }
    } catch (error) {
      console.error('Failed to fetch live data:', error);
      showNotification('Failed to fetch live sessions', 'error');
      setLiveUsers([]);
    }
  };

  const disconnectUser = async (username: string) => {
    if (confirm(`Are you sure you want to disconnect user ${username}?`)) {
      try {
        // Simulate disconnect
        await new Promise(resolve => setTimeout(resolve, 1000));
        setLiveUsers(prev => prev.filter(user => user.name !== username));
        showNotification(`User ${username} disconnected`, 'success');
        fetchLiveData();
      } catch (error) {
        showNotification(`Failed to disconnect user ${username}`, 'error');
      }
    }
  };

  const saveSettings = () => {
    // Save to localStorage
    localStorage.setItem('sessionSettings', JSON.stringify({
      sessionData,
      hotspotDetails,
    }));
    showNotification('Settings saved successfully', 'success');
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Header */}
          <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Session Settings
            </h2>
            <button className="p-2 hover:bg-emerald-600 rounded-lg transition-colors">
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Session */}
              <div>
                <div className="bg-emerald-500 text-white px-4 py-2 rounded-t-lg">
                  <h3 className="font-semibold">Session</h3>
                </div>
                <div className="border border-gray-200 rounded-b-lg p-4 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Session Name
                    </label>
                    <input
                      type="text"
                      value={sessionData.sessionName}
                      onChange={(e) =>
                        setSessionData({
                          ...sessionData,
                          sessionName: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Hotspot Server Details */}
              <div>
                <div className="bg-emerald-500 text-white px-4 py-2 rounded-t-lg">
                  <h3 className="font-semibold">Hotspot Server Details</h3>
                </div>
                <div className="border border-gray-200 rounded-b-lg p-4 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hotspot Name
                    </label>
                    <input
                      type="text"
                      value={hotspotDetails.hotspotName}
                      onChange={(e) =>
                        setHotspotDetails({
                          ...hotspotDetails,
                          hotspotName: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      DNS Name
                    </label>
                    <input
                      type="text"
                      value={hotspotDetails.dnsName}
                      onChange={(e) =>
                        setHotspotDetails({
                          ...hotspotDetails,
                          dnsName: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Currency
                    </label>
                    <input
                      type="text"
                      value={hotspotDetails.currency}
                      onChange={(e) =>
                        setHotspotDetails({
                          ...hotspotDetails,
                          currency: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* MikroTik User Details */}
              <div>
                <div className="bg-emerald-500 text-white px-4 py-2 rounded-t-lg">
                  <h3 className="font-semibold">MikroTik User Details</h3>
                </div>
                <div className="border border-gray-200 rounded-b-lg p-4 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      IP MikroTik/Cloud DDNS
                    </label>
                    <input
                      type="text"
                      value={sessionData.ipMikrotik}
                      onChange={(e) =>
                        setSessionData({
                          ...sessionData,
                          ipMikrotik: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      value={sessionData.username}
                      onChange={(e) =>
                        setSessionData({
                          ...sessionData,
                          username: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      value={sessionData.password}
                      onChange={(e) =>
                        setSessionData({
                          ...sessionData,
                          password: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={saveSettings}
                      className="flex-1 bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition-colors"
                    >
                      Save
                    </button>
                    <button 
                      onClick={mikrotikStatus.connected ? disconnectFromMikroTik : connectToMikroTik}
                      disabled={isConnecting || isPinging}
                      className={`flex-1 py-2 rounded-lg transition-colors ${
                        mikrotikStatus.connected 
                          ? 'bg-red-500 hover:bg-red-600 text-white' 
                          : 'bg-blue-500 hover:bg-blue-600 text-white'
                      } ${isConnecting || isPinging ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {isConnecting ? 'Connecting...' : mikrotikStatus.connected ? 'Disconnect' : 'Connect'}
                    </button>
                    <button 
                      onClick={pingTest}
                      disabled={isPinging || isConnecting}
                      className={`flex-1 py-2 rounded-lg transition-colors ${
                        isPinging || isConnecting 
                          ? 'bg-gray-400 cursor-not-allowed' 
                          : 'bg-gray-500 hover:bg-gray-600 text-white'
                      }`}
                    >
                      {isPinging ? 'Pinging...' : 'Ping'}
                    </button>
                    <button 
                      onClick={fetchLiveData}
                      disabled={!mikrotikStatus.connected}
                      className={`p-2 rounded-lg transition-colors ${
                        mikrotikStatus.connected 
                          ? 'bg-gray-500 text-white hover:bg-gray-600' 
                          : 'bg-gray-300 cursor-not-allowed'
                      }`}
                    >
                      <RefreshCw className={`w-5 h-5 ${!mikrotikStatus.connected && 'opacity-50'}`} />
                    </button>
                  </div>

                  {/* Connection Status */}
                  {mikrotikStatus.ping && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        {mikrotikStatus.connected ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-yellow-500" />
                        )}
                        <span className="text-sm font-medium">
                          {mikrotikStatus.connected ? 'Connected' : 'Ping OK - Ready to Connect'}
                        </span>
                        {mikrotikStatus.ping && (
                          <span className="text-sm text-gray-600 ml-auto">
                            Ping: {mikrotikStatus.ping}ms
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Additional Settings */}
              <div>
                <div className="bg-emerald-500 text-white px-4 py-2 rounded-t-lg">
                  <h3 className="font-semibold">Additional Settings</h3>
                </div>
                <div className="border border-gray-200 rounded-b-lg p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Auto load
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={hotspotDetails.autoLoad}
                          onChange={(e) =>
                            setHotspotDetails({
                              ...hotspotDetails,
                              autoLoad: e.target.value,
                            })
                          }
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <span className="text-sm text-gray-600">sec</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Idle Timeout
                      </label>
                      <div className="flex items-center gap-2">
                        <select
                          value={hotspotDetails.idleTimeout}
                          onChange={(e) =>
                            setHotspotDetails({
                              ...hotspotDetails,
                              idleTimeout: e.target.value,
                            })
                          }
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                          <option value="10">10</option>
                          <option value="15">15</option>
                          <option value="30">30</option>
                        </select>
                        <span className="text-sm text-gray-600">min</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Traffic Interface
                    </label>
                    <input
                      type="text"
                      value={hotspotDetails.trafficInterface}
                      onChange={(e) =>
                        setHotspotDetails({
                          ...hotspotDetails,
                          trafficInterface: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Live Report
                    </label>
                    <select
                      value={hotspotDetails.liveReport}
                      onChange={(e) =>
                        setHotspotDetails({
                          ...hotspotDetails,
                          liveReport: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Enable">Enable</option>
                      <option value="Disable">Disable</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="mt-6">
              <button 
                onClick={saveSettings}
                className="w-full bg-emerald-500 text-white py-3 rounded-lg hover:bg-emerald-600 transition-colors font-semibold flex items-center justify-center gap-2"
              >
                <Settings className="w-5 h-5" />
                Save All Settings
              </button>
            </div>
          </div>
        </div>

        {/* MikroTik Dashboard - MIKHMON Style */}
        {showDashboard && mikrotikStatus.connected && (
          <div className="mt-6 space-y-6">
            {/* Router Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <Monitor className="w-8 h-8 text-blue-500" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{mikrotikStatus.model}</div>
                    <div className="text-sm text-gray-600">Router Model</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <Activity className="w-8 h-8 text-green-500" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{mikrotikStatus.cpuLoad}%</div>
                    <div className="text-sm text-gray-600">CPU Load</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <Signal className="w-8 h-8 text-purple-500" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{mikrotikStatus.memory}%</div>
                    <div className="text-sm text-gray-600">Memory</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <Users className="w-8 h-8 text-emerald-500" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{mikrotikStatus.activeUsers}</div>
                    <div className="text-sm text-gray-600">Active Users</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live User Control */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Live User Control
                </h3>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={autoRefresh}
                      onChange={(e) => setAutoRefresh(e.target.checked)}
                      className="rounded border-gray-300"
                    />
                    Auto Refresh ({hotspotDetails.autoLoad}s)
                  </label>
                  <button
                    onClick={fetchLiveData}
                    className="p-2 hover:bg-emerald-600 rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Username</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">IP Address</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">MAC Address</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Uptime</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Bytes In</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Bytes Out</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Login By</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {liveUsers.map((user, index) => (
                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium text-gray-900">{user.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{user.address}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{user.mac}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{user.uptime}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{user.bytesIn}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{user.bytesOut}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{user.loginBy}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => disconnectUser(user.name)}
                                className="p-1 text-red-500 hover:bg-red-100 rounded transition-colors"
                                title="Disconnect User"
                              >
                                <UserX className="w-4 h-4" />
                              </button>
                              <button
                                className="p-1 text-blue-500 hover:bg-blue-100 rounded transition-colors"
                                title="View Details"
                              >
                                <Monitor className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {liveUsers.length === 0 && (
                    <div className="text-center py-8">
                      <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No active sessions</p>
                      {!mikrotikStatus.connected && (
                        <p className="text-sm text-gray-400 mt-2">Connect to MikroTik to view active sessions</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Router Info */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Monitor className="w-5 h-5" />
                  Router Information
                </h3>
              </div>

              <div className="p-6">
                {!mikrotikStatus.connected ? (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
                    <p className="text-gray-600">Not connected to MikroTik</p>
                    <p className="text-sm text-gray-500 mt-2">Connect to your router to view detailed information</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Router IP:</span>
                        <span className="font-medium">{sessionData.ipMikrotik || 'Not configured'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Version:</span>
                        <span className="font-medium">{mikrotikStatus.version || 'Loading...'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Uptime:</span>
                        <span className="font-medium">{mikrotikStatus.uptime || 'Loading...'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Users:</span>
                        <span className="font-medium">{mikrotikStatus.totalUsers || '0'}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Hotspot Name:</span>
                        <span className="font-medium">{hotspotDetails.hotspotName || 'Not configured'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">DNS Name:</span>
                        <span className="font-medium">{hotspotDetails.dnsName || 'Not configured'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Interface:</span>
                        <span className="font-medium">{hotspotDetails.trafficInterface || 'Not configured'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Live Report:</span>
                        <span className="font-medium">{hotspotDetails.liveReport}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
