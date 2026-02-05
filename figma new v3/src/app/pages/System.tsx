import { Server, Calendar, Cpu, HardDrive, Network } from "lucide-react";

export function System() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Server className="w-6 h-6" />
        <h1 className="text-2xl font-bold">System Information</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* System Date & Time */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold">System Date & Time</h2>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Date:</span>
              <span className="font-medium">jan/22/2019 15:18:11</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Uptime:</span>
              <span className="font-medium">2w 4d 23:42:55</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Timezone:</span>
              <span className="font-medium">UTC+7</span>
            </div>
          </div>
        </div>

        {/* Board Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <Server className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold">Board Information</h2>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Board Name:</span>
              <span className="font-medium">HEX S</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Model:</span>
              <span className="font-medium">RB760iGS</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Router OS:</span>
              <span className="font-medium">6.43.4 (stable)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Architecture:</span>
              <span className="font-medium">MIPSBE</span>
            </div>
          </div>
        </div>

        {/* System Resources */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <Cpu className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold">System Resources</h2>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">CPU Load:</span>
              <span className="font-medium">8%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Free Memory:</span>
              <span className="font-medium">201.35 MiB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Memory:</span>
              <span className="font-medium">256 MiB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Free HDD:</span>
              <span className="font-medium">5.33 MiB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total HDD:</span>
              <span className="font-medium">16 MiB</span>
            </div>
          </div>
        </div>

        {/* Network Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <Network className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-semibold">Network Information</h2>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">WAN IP:</span>
              <span className="font-medium">192.168.1.1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">LAN IP:</span>
              <span className="font-medium">10.1.0.1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">DNS Server:</span>
              <span className="font-medium">8.8.8.8</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Gateway:</span>
              <span className="font-medium">192.168.1.254</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
