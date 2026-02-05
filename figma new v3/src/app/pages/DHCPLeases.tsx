import { Network } from "lucide-react";

interface DHCPLease {
  id: string;
  ipAddress: string;
  macAddress: string;
  hostname: string;
  leaseTime: string;
  status: "active" | "expired";
}

export function DHCPLeases() {
  const leases: DHCPLease[] = [
    {
      id: "1",
      ipAddress: "10.1.30.49",
      macAddress: "AA:BB:CC:DD:EE:01",
      hostname: "device-001",
      leaseTime: "2h 15m remaining",
      status: "active",
    },
    {
      id: "2",
      ipAddress: "10.1.40.244",
      macAddress: "AA:BB:CC:DD:EE:02",
      hostname: "device-002",
      leaseTime: "1h 45m remaining",
      status: "active",
    },
    {
      id: "3",
      ipAddress: "10.1.35.122",
      macAddress: "AA:BB:CC:DD:EE:03",
      hostname: "device-003",
      leaseTime: "expired",
      status: "expired",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Network className="w-6 h-6" />
        <h1 className="text-2xl font-bold">DHCP Leases</h1>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Active DHCP Leases</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 font-semibold">IP Address</th>
                <th className="text-left p-4 font-semibold">MAC Address</th>
                <th className="text-left p-4 font-semibold">Hostname</th>
                <th className="text-left p-4 font-semibold">Lease Time</th>
                <th className="text-left p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {leases.map((lease) => (
                <tr key={lease.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                      {lease.ipAddress}
                    </code>
                  </td>
                  <td className="p-4">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                      {lease.macAddress}
                    </code>
                  </td>
                  <td className="p-4 font-medium">{lease.hostname}</td>
                  <td className="p-4">{lease.leaseTime}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        lease.status === "active"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {lease.status}
                    </span>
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
