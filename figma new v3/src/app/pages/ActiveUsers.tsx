import { useState } from "react";
import { Activity, Trash2, RefreshCw } from "lucide-react";
import { Button } from "../components/ui/button";

interface ActiveUser {
  id: string;
  username: string;
  ipAddress: string;
  macAddress: string;
  loginTime: string;
  uptime: string;
  bytesIn: string;
  bytesOut: string;
}

export function ActiveUsers() {
  const [activeUsers, setActiveUsers] = useState<ActiveUser[]>([
    {
      id: "1",
      username: "user001",
      ipAddress: "10.1.30.49",
      macAddress: "AA:BB:CC:DD:EE:01",
      loginTime: "14:55:08",
      uptime: "2h 15m",
      bytesIn: "125.5 MB",
      bytesOut: "45.2 MB",
    },
    {
      id: "2",
      username: "user002",
      ipAddress: "10.1.40.244",
      macAddress: "AA:BB:CC:DD:EE:02",
      loginTime: "13:20:15",
      uptime: "3h 50m",
      bytesIn: "256.8 MB",
      bytesOut: "89.3 MB",
    },
    {
      id: "3",
      username: "user003",
      ipAddress: "10.1.35.122",
      macAddress: "AA:BB:CC:DD:EE:03",
      loginTime: "15:10:22",
      uptime: "1h 5m",
      bytesIn: "78.2 MB",
      bytesOut: "32.1 MB",
    },
  ]);

  const removeUser = (id: string) => {
    setActiveUsers(activeUsers.filter((u) => u.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6" />
          <h1 className="text-2xl font-bold">Active Users</h1>
        </div>
        <Button variant="outline" className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">
            Currently Online: {activeUsers.length} users
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 font-semibold">Username</th>
                <th className="text-left p-4 font-semibold">IP Address</th>
                <th className="text-left p-4 font-semibold">MAC Address</th>
                <th className="text-left p-4 font-semibold">Login Time</th>
                <th className="text-left p-4 font-semibold">Uptime</th>
                <th className="text-left p-4 font-semibold">Bytes In</th>
                <th className="text-left p-4 font-semibold">Bytes Out</th>
                <th className="text-left p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeUsers.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{user.username}</td>
                  <td className="p-4">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                      {user.ipAddress}
                    </code>
                  </td>
                  <td className="p-4">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                      {user.macAddress}
                    </code>
                  </td>
                  <td className="p-4">{user.loginTime}</td>
                  <td className="p-4">{user.uptime}</td>
                  <td className="p-4">{user.bytesIn}</td>
                  <td className="p-4">{user.bytesOut}</td>
                  <td className="p-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1 text-red-600 hover:bg-red-50"
                      onClick={() => removeUser(user.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
