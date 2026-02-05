import { useState, useEffect } from "react";
import { 
  Satellite, 
  Shield, 
  Server, 
  Wifi, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Settings,
  RefreshCw,
  Activity,
  HardDrive,
  Cpu,
  MemoryStick,
  Globe,
  Users
} from "lucide-react";
import { integrationService, IntegrationStatus } from "../services/integrations";
import { useApp } from "../context/AppContext";

export function IntegrationsDashboard() {
  const { showNotification } = useApp();
  const [statuses, setStatuses] = useState<IntegrationStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    loadIntegrationStatuses();
  }, []);

  const loadIntegrationStatuses = async () => {
    setLoading(true);
    try {
      const integrationStatuses = await integrationService.getAllIntegrationStatuses();
      setStatuses(integrationStatuses);
    } catch (error) {
      showNotification('Failed to load integration statuses', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getServiceIcon = (service: string) => {
    switch (service) {
      case 'Starlink':
        return <Satellite className="w-6 h-6 text-blue-500" />;
      case 'WireGuard':
        return <Shield className="w-6 h-6 text-purple-500" />;
      case 'VPS':
        return <Server className="w-6 h-6 text-emerald-500" />;
      default:
        return <Wifi className="w-6 h-6 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'error':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const handleConnectService = async (service: string) => {
    try {
      let result;
      
      switch (service) {
        case 'Starlink':
          result = await integrationService.connectStarlink({
            apiKey: 'demo-key',
            terminalId: 'demo-terminal',
            serviceAddress: 'demo-address'
          });
          break;
        case 'WireGuard':
          result = await integrationService.setupWireGuard({
            privateKey: 'demo-private-key',
            publicKey: 'demo-public-key',
            endpoint: 'demo-endpoint:51820',
            allowedIPs: ['10.0.0.0/24'],
            dns: ['1.1.1.1', '8.8.8.8']
          });
          break;
        case 'VPS':
          result = await integrationService.connectVPS({
            provider: 'digitalocean',
            apiKey: 'demo-api-key',
            region: 'sgp1',
            size: 's-2vcpu-4gb',
            image: 'ubuntu-22-04-x64'
          });
          break;
        default:
          return;
      }

      if (result.status === 'connected') {
        showNotification(`${service} connected successfully`, 'success');
        loadIntegrationStatuses();
      } else {
        showNotification(`Failed to connect ${service}`, 'error');
      }
    } catch (error) {
      showNotification(`Failed to connect ${service}`, 'error');
    }
  };

  const renderServiceDetails = (service: string, details: any) => {
    switch (service) {
      case 'Starlink':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium">Signal Strength</span>
                </div>
                <div className="text-2xl font-bold text-blue-600">{details.signalStrength}%</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Globe className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">Latency</span>
                </div>
                <div className="text-2xl font-bold text-green-600">{details.latency}ms</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900 dark:text-gray-100">Data Usage</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Download:</span>
                  <span className="font-medium">{details.dataUsage.download} GB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Upload:</span>
                  <span className="font-medium">{details.dataUsage.upload} GB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Remaining:</span>
                  <span className="font-medium text-green-600">{details.dataUsage.remaining} GB</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'WireGuard':
        return (
          <div className="space-y-4">
            <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-purple-500" />
                <span className="font-medium">VPN Status</span>
              </div>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span>Interface:</span>
                  <span className="font-medium">{details.interface}</span>
                </div>
                <div className="flex justify-between">
                  <span>Active Peers:</span>
                  <span className="font-medium">{details.peers}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
              <h4 className="font-medium text-purple-900 dark:text-purple-100 mb-2">Configuration</h4>
              <pre className="text-xs text-purple-800 dark:text-purple-200 whitespace-pre-wrap">
                {details.config}
              </pre>
            </div>
          </div>
        );

      case 'VPS':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Cpu className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm font-medium">CPU Usage</span>
                </div>
                <div className="text-2xl font-bold text-emerald-600">{details.cpu.usage}%</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <MemoryStick className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium">Memory</span>
                </div>
                <div className="text-2xl font-bold text-blue-600">
                  {Math.round((details.memory.used / details.memory.total) * 100)}%
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-gray-900 dark:text-gray-100">Resources</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Storage:</span>
                  <span className="font-medium">{details.disk.used}/{details.disk.total} GB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Bandwidth:</span>
                  <span className="font-medium">{details.bandwidth.used}/{details.bandwidth.monthly} GB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Uptime:</span>
                  <span className="font-medium">{details.uptime}</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <div className="text-gray-500">No details available</div>;
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Service Integrations
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor and manage your Starlink, WireGuard, and VPS services
          </p>
        </div>
        <button
          onClick={loadIntegrationStatuses}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Integration Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {['Starlink', 'WireGuard', 'VPS'].map((service) => {
          const status = statuses.find(s => s.service === service);
          const isConnected = status?.status === 'connected';

          return (
            <div
              key={service}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {getServiceIcon(service)}
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {service}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      {getStatusIcon(status?.status || 'disconnected')}
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(status?.status || 'disconnected')}`}>
                        {status?.status || 'disconnected'}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedService(selectedService === service ? null : service)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Settings className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {isConnected && status?.lastSync && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                  Last sync: {new Date(status.lastSync).toLocaleString()}
                </p>
              )}

              {!isConnected ? (
                <button
                  onClick={() => handleConnectService(service)}
                  className="w-full py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors font-medium"
                >
                  Connect {service}
                </button>
              ) : (
                <button
                  onClick={() => setSelectedService(selectedService === service ? null : service)}
                  className="w-full py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  View Details
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Service Details Panel */}
      {selectedService && (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              {getServiceIcon(selectedService)}
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                {selectedService} Details
              </h2>
            </div>
            <button
              onClick={() => setSelectedService(null)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <XCircle className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {(() => {
            const status = statuses.find(s => s.service === selectedService);
            return status?.details ? renderServiceDetails(selectedService, status.details) : null;
          })()}
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3">
            <Satellite className="w-8 h-8 text-blue-500" />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {statuses.filter(s => s.service === 'Starlink' && s.status === 'connected').length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Starlink Active</div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-purple-500" />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {statuses.filter(s => s.service === 'WireGuard' && s.status === 'connected').length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">VPN Active</div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3">
            <Server className="w-8 h-8 text-emerald-500" />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {statuses.filter(s => s.service === 'VPS' && s.status === 'connected').length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">VPS Active</div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3">
            <Activity className="w-8 h-8 text-orange-500" />
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {statuses.filter(s => s.status === 'connected').length}/{statuses.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Services Online</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
