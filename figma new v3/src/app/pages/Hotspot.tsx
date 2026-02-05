import { useState } from "react";
import { Wifi, Plus, Trash2, Power, Edit, MoreVertical } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Switch } from "../components/ui/switch";

interface HotspotInterface {
  id: string;
  name: string;
  interface: string;
  status: "enabled" | "disabled";
  users: number;
}

export function Hotspot() {
  const [hotspots, setHotspots] = useState<HotspotInterface[]>([
    { id: "1", name: "hotspot1", interface: "ether2", status: "enabled", users: 13 },
    { id: "2", name: "hotspot2", interface: "ether3", status: "disabled", users: 0 },
    { id: "3", name: "hotspot-guest", interface: "wlan1", status: "enabled", users: 5 },
  ]);

  const toggleStatus = (id: string) => {
    setHotspots(
      hotspots.map((h) =>
        h.id === id
          ? { ...h, status: h.status === "enabled" ? "disabled" : "enabled" }
          : h
      )
    );
  };

  const deleteHotspot = (id: string) => {
    setHotspots(hotspots.filter((h) => h.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Hotspot Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your hotspot interfaces and configurations</p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Plus className="w-4 h-4" />
          Add Hotspot
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Total Hotspots</p>
              <p className="text-3xl font-bold mt-1">{hotspots.length}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Wifi className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Active Hotspots</p>
              <p className="text-3xl font-bold mt-1">
                {hotspots.filter((h) => h.status === "enabled").length}
              </p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Power className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Total Users</p>
              <p className="text-3xl font-bold mt-1">
                {hotspots.reduce((acc, h) => acc + h.users, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Wifi className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Hotspot List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Active Hotspots</h2>
          <p className="text-sm text-gray-500 mt-1">Manage and monitor your hotspot interfaces</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left p-4 text-sm font-semibold text-gray-700">Name</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">Interface</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">Active Users</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {hotspots.map((hotspot) => (
                <tr key={hotspot.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        hotspot.status === "enabled" 
                          ? "bg-blue-100 text-blue-600" 
                          : "bg-gray-100 text-gray-400"
                      }`}>
                        <Wifi className="w-5 h-5" />
                      </div>
                      <span className="font-medium text-gray-800">{hotspot.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                      {hotspot.interface}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={hotspot.status === "enabled"}
                        onCheckedChange={() => toggleStatus(hotspot.id)}
                      />
                      <span
                        className={`text-sm font-medium ${
                          hotspot.status === "enabled"
                            ? "text-green-600"
                            : "text-gray-500"
                        }`}
                      >
                        {hotspot.status === "enabled" ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-lg text-sm font-semibold">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      {hotspot.users} users
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="gap-1 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200">
                        <Edit className="w-3 h-3" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1 text-red-600 hover:bg-red-50 hover:border-red-200"
                        onClick={() => deleteHotspot(hotspot.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Hotspot Settings */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-1">Hotspot Configuration</h2>
        <p className="text-sm text-gray-500 mb-6">Configure global hotspot settings</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Login Page Title</label>
            <Input placeholder="SKYNITY Hotspot" className="border-gray-200 focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout</label>
            <Input placeholder="1h" className="border-gray-200 focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Idle Timeout</label>
            <Input placeholder="5m" className="border-gray-200 focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">DNS Name</label>
            <Input placeholder="hotspot.skynity.local" className="border-gray-200 focus:border-blue-500" />
          </div>
        </div>
        <div className="mt-6">
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
}