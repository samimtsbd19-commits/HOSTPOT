import { useState } from "react";
import {
  Server,
  Plus,
  Edit,
  Trash2,
  Wifi,
  X,
  Check,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

interface Router {
  id: number;
  name: string;
  ip: string;
  username: string;
  password: string;
  port: string;
  status: "connected" | "disconnected" | "error";
  lastSync: string;
  isDefault: boolean;
}

export function RouterManagement() {
  const [routers, setRouters] = useState<Router[]>([
    {
      id: 1,
      name: "Main Router",
      ip: "hebi08k9mda.sn.mynetname.net",
      username: "admin",
      password: "••••••",
      port: "8728",
      status: "connected",
      lastSync: "2 minutes ago",
      isDefault: true,
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRouter, setEditingRouter] = useState<Router | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    ip: "",
    username: "",
    password: "",
    port: "8728",
  });
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleAddRouter = () => {
    setShowAddModal(true);
    setEditingRouter(null);
    setFormData({
      name: "",
      ip: "",
      username: "",
      password: "",
      port: "8728",
    });
    setConnectionStatus("idle");
  };

  const handleEditRouter = (router: Router) => {
    setEditingRouter(router);
    setFormData({
      name: router.name,
      ip: router.ip,
      username: router.username,
      password: router.password,
      port: router.port,
    });
    setShowAddModal(true);
    setConnectionStatus("idle");
  };

  const handleDeleteRouter = (id: number) => {
    if (confirm("Are you sure you want to delete this router?")) {
      setRouters(routers.filter((r) => r.id !== id));
    }
  };

  const handleTestConnection = async () => {
    setTestingConnection(true);
    setConnectionStatus("idle");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock success/error
    const isSuccess = Math.random() > 0.3;
    setConnectionStatus(isSuccess ? "success" : "error");
    setTestingConnection(false);
  };

  const handleSaveRouter = () => {
    if (editingRouter) {
      // Update existing router
      setRouters(
        routers.map((r) =>
          r.id === editingRouter.id
            ? {
                ...r,
                ...formData,
                status: connectionStatus === "success" ? "connected" : r.status,
                lastSync: "just now",
              }
            : r
        )
      );
    } else {
      // Add new router
      const newRouter: Router = {
        id: Date.now(),
        ...formData,
        status: connectionStatus === "success" ? "connected" : "disconnected",
        lastSync: "just now",
        isDefault: routers.length === 0,
      };
      setRouters([...routers, newRouter]);
    }
    setShowAddModal(false);
  };

  const handleSetDefault = (id: number) => {
    setRouters(
      routers.map((r) => ({
        ...r,
        isDefault: r.id === id,
      }))
    );
  };

  const handleSync = (id: number) => {
    setRouters(
      routers.map((r) =>
        r.id === id ? { ...r, lastSync: "just now" } : r
      )
    );
  };

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="bg-emerald-500 dark:bg-emerald-600 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Server className="w-5 h-5" />
            Router Management
          </h2>
          <button
            onClick={handleAddRouter}
            className="px-4 py-2 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Router
          </button>
        </div>

        {/* Routers List */}
        <div className="p-6">
          {routers.length === 0 ? (
            <div className="text-center py-12">
              <Server className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                No Routers Added
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Add your first MikroTik router to get started
              </p>
              <button
                onClick={handleAddRouter}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                Add Router
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {routers.map((router) => (
                <div
                  key={router.id}
                  className={`border-2 rounded-lg p-6 transition-all ${
                    router.status === "connected"
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                      : router.status === "error"
                      ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                      : "border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                        {router.name}
                        {router.isDefault && (
                          <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded">
                            Default
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {router.ip}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {router.status === "connected" ? (
                        <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                          <Check className="w-4 h-4" />
                        </span>
                      ) : router.status === "error" ? (
                        <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                          <AlertCircle className="w-4 h-4" />
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                          <Wifi className="w-4 h-4" />
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">
                        Username:
                      </span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {router.username}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Port:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {router.port}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">
                        Last Sync:
                      </span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {router.lastSync}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {!router.isDefault && (
                      <button
                        onClick={() => handleSetDefault(router.id)}
                        className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      onClick={() => handleSync(router.id)}
                      className="px-3 py-2 bg-gray-500 dark:bg-gray-600 text-white rounded-lg hover:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
                      title="Sync"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleEditRouter(router)}
                      className="px-3 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteRouter(router.id)}
                      className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Router Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-lg w-full">
            <div className="bg-emerald-500 dark:bg-emerald-600 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
              <h3 className="font-semibold">
                {editingRouter ? "Edit Router" : "Add New Router"}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-white hover:bg-emerald-600 dark:hover:bg-emerald-700 rounded p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Router Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Main Router"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  IP Address / Cloud DDNS
                </label>
                <input
                  type="text"
                  value={formData.ip}
                  onChange={(e) =>
                    setFormData({ ...formData, ip: e.target.value })
                  }
                  placeholder="e.g., 192.168.1.1 or example.sn.mynetname.net"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                  placeholder="e.g., admin"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  API Port
                </label>
                <input
                  type="text"
                  value={formData.port}
                  onChange={(e) =>
                    setFormData({ ...formData, port: e.target.value })
                  }
                  placeholder="8728"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>

              {/* Connection Test */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <button
                  onClick={handleTestConnection}
                  disabled={testingConnection}
                  className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {testingConnection ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Testing Connection...
                    </>
                  ) : (
                    <>
                      <Wifi className="w-4 h-4" />
                      Test Connection
                    </>
                  )}
                </button>

                {connectionStatus === "success" && (
                  <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                    <Check className="w-5 h-5" />
                    <span className="text-sm">Connection successful!</span>
                  </div>
                )}

                {connectionStatus === "error" && (
                  <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-2 text-red-700 dark:text-red-300">
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm">
                      Connection failed. Please check credentials.
                    </span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveRouter}
                  disabled={
                    !formData.name ||
                    !formData.ip ||
                    !formData.username ||
                    !formData.password
                  }
                  className="flex-1 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {editingRouter ? "Update Router" : "Add Router"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
