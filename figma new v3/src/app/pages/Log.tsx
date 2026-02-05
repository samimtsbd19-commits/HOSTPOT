import { useState } from "react";
import { ScrollText, RefreshCw } from "lucide-react";
import { Button } from "../components/ui/button";

interface LogEntry {
  id: string;
  time: string;
  user: string;
  ip: string;
  message: string;
  type: "info" | "error" | "warning";
}

export function Log() {
  const [logs] = useState<LogEntry[]>([
    {
      id: "1",
      time: "14:55:08",
      user: "isa27",
      ip: "10.1.30.49",
      message: "log in by cookie",
      type: "info",
    },
    {
      id: "2",
      time: "14:54:17",
      user: "vmm3465",
      ip: "10.1.40.244",
      message: "login failed invalid username or password",
      type: "error",
    },
    {
      id: "3",
      time: "14:54:15",
      user: "vmm3465",
      ip: "10.1.40.244",
      message: "log in by http-chap",
      type: "info",
    },
    {
      id: "4",
      time: "14:54:13",
      user: "vmm3465",
      ip: "10.1.40.244",
      message: "login failed invalid username or password",
      type: "error",
    },
    {
      id: "5",
      time: "14:54:13",
      user: "vmm3465",
      ip: "10.1.40.244",
      message: "log in by cookie",
      type: "info",
    },
    {
      id: "6",
      time: "14:54:07",
      user: "vmm3465",
      ip: "10.1.40.244",
      message: "login failed invalid username or password",
      type: "error",
    },
    {
      id: "7",
      time: "14:54:07",
      user: "vmm3465",
      ip: "10.1.40.244",
      message: "log in by mac-cookie",
      type: "info",
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ScrollText className="w-6 h-6" />
          <h1 className="text-2xl font-bold">Application Log</h1>
        </div>
        <Button variant="outline" className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-4 font-semibold">Time</th>
                <th className="text-left p-4 font-semibold">User</th>
                <th className="text-left p-4 font-semibold">IP Address</th>
                <th className="text-left p-4 font-semibold">Message</th>
                <th className="text-left p-4 font-semibold">Type</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{log.time}</td>
                  <td className="p-4 font-medium">{log.user}</td>
                  <td className="p-4">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                      {log.ip}
                    </code>
                  </td>
                  <td className="p-4 text-gray-600">{log.message}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        log.type === "error"
                          ? "bg-red-100 text-red-800"
                          : log.type === "warning"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {log.type}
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
