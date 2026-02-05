import { BarChart3 } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export function TrafficMonitor() {
  const trafficData = [
    { time: "15:16:30", tx: 1.5, rx: 0.2 },
    { time: "15:17:00", tx: 2.8, rx: 0.5 },
    { time: "15:17:30", tx: 7.13, rx: 1.2 },
    { time: "15:18:00", tx: 5.2, rx: 0.8 },
    { time: "15:18:30", tx: 3.1, rx: 0.4 },
    { time: "15:19:00", tx: 2.38, rx: 0.3 },
    { time: "15:19:30", tx: 1.8, rx: 0.2 },
    { time: "15:20:00", tx: 2.5, rx: 0.4 },
    { time: "15:20:30", tx: 4.2, rx: 0.7 },
    { time: "15:21:00", tx: 6.8, rx: 1.1 },
    { time: "15:21:30", tx: 5.5, rx: 0.9 },
    { time: "15:22:00", tx: 4.77, rx: 0.6 },
    { time: "15:22:30", tx: 3.5, rx: 0.5 },
    { time: "15:23:00", tx: 2.9, rx: 0.4 },
    { time: "15:23:30", tx: 5.1, rx: 0.8 },
    { time: "15:24:00", tx: 6.3, rx: 1.0 },
    { time: "15:24:30", tx: 5.8, rx: 0.9 },
    { time: "15:25:00", tx: 4.5, rx: 0.7 },
    { time: "15:25:30", tx: 6.2, rx: 1.0 },
    { time: "15:26:00", tx: 5.9, rx: 0.9 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <BarChart3 className="w-6 h-6" />
        <h1 className="text-2xl font-bold">Traffic Monitor</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Interface ether1-wan</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">Current TX</p>
            <p className="text-2xl font-bold text-blue-600">5.9 Mbps</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">Current RX</p>
            <p className="text-2xl font-bold text-red-600">0.9 Mbps</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-600">Total Traffic</p>
            <p className="text-2xl font-bold text-green-600">6.8 Mbps</p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={trafficData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" tick={{ fontSize: 12 }} />
            <YAxis
              label={{
                value: "Mbps",
                angle: -90,
                position: "insideLeft",
                fontSize: 12,
              }}
              tick={{ fontSize: 12 }}
            />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="tx"
              stroke="#17a2b8"
              strokeWidth={2}
              dot={false}
              name="TX (Upload)"
            />
            <Line
              type="monotone"
              dataKey="rx"
              stroke="#dc3545"
              strokeWidth={2}
              dot={false}
              name="RX (Download)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
