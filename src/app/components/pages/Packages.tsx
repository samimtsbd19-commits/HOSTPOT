import { useState } from "react";
import { Plus, Edit2, Trash2, Save, X } from "lucide-react";

interface Package {
  id: string;
  name: string;
  duration: string;
  dataLimit: string;
  price: number;
  description: string;
  active: boolean;
}

export default function Packages() {
  const [darkMode, setDarkMode] = useState(false);
  const [packages, setPackages] = useState<Package[]>([
    {
      id: "1",
      name: "Basic",
      duration: "1 Hour",
      dataLimit: "1 GB",
      price: 20,
      description: "Limited bandwidth access",
      active: true,
    },
    {
      id: "2",
      name: "Standard",
      duration: "1 Day",
      dataLimit: "5 GB",
      price: 50,
      description: "Standard internet package",
      active: true,
    },
    {
      id: "3",
      name: "Premium",
      duration: "7 Days",
      dataLimit: "20 GB",
      price: 200,
      description: "Premium high-speed access",
      active: true,
    },
    {
      id: "4",
      name: "Ultimate",
      duration: "30 Days",
      dataLimit: "100 GB",
      price: 500,
      description: "Unlimited browsing experience",
      active: true,
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Package | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPackage, setNewPackage] = useState<Partial<Package>>({
    name: "",
    duration: "",
    dataLimit: "",
    price: 0,
    description: "",
    active: true,
  });

  const bgClass = darkMode ? "bg-slate-900" : "bg-slate-50";
  const cardBg = darkMode ? "bg-slate-800" : "bg-white";
  const textPrimary = darkMode ? "text-white" : "text-gray-900";
  const textSecondary = darkMode ? "text-slate-400" : "text-gray-600";
  const borderColor = darkMode ? "border-slate-700" : "border-gray-200";

  const handleEdit = (pkg: Package) => {
    setEditingId(pkg.id);
    setEditData({ ...pkg });
  };

  const handleSave = () => {
    if (editData) {
      setPackages(packages.map((p) => (p.id === editData.id ? editData : p)));
      setEditingId(null);
      setEditData(null);
    }
  };

  const handleDelete = (id: string) => {
    setPackages(packages.filter((p) => p.id !== id));
  };

  const handleAddPackage = () => {
    if (newPackage.name && newPackage.price) {
      const pkg: Package = {
        id: Date.now().toString(),
        name: newPackage.name || "",
        duration: newPackage.duration || "",
        dataLimit: newPackage.dataLimit || "",
        price: newPackage.price || 0,
        description: newPackage.description || "",
        active: newPackage.active !== false,
      };
      setPackages([...packages, pkg]);
      setShowAddForm(false);
      setNewPackage({
        name: "",
        duration: "",
        dataLimit: "",
        price: 0,
        description: "",
        active: true,
      });
    }
  };

  return (
    <div className={`${bgClass} p-6 min-h-screen space-y-6`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-3xl font-bold ${textPrimary}`}>Packages</h1>
          <p className={textSecondary}>Manage internet packages and pricing</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg ${
              darkMode
                ? "bg-slate-700 text-yellow-400"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" /> Add Package
          </button>
        </div>
      </div>

      {/* Add New Package Form */}
      {showAddForm && (
        <div className={`${cardBg} border ${borderColor} rounded-lg p-6 space-y-4`}>
          <h2 className={`text-xl font-bold ${textPrimary}`}>Create New Package</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Package Name"
              value={newPackage.name || ""}
              onChange={(e) => setNewPackage({ ...newPackage, name: e.target.value })}
              className={`px-4 py-2 rounded-lg border ${borderColor} ${
                darkMode ? "bg-slate-700 text-white" : "bg-white"
              }`}
            />
            <input
              type="text"
              placeholder="Duration (e.g., 1 Hour)"
              value={newPackage.duration || ""}
              onChange={(e) => setNewPackage({ ...newPackage, duration: e.target.value })}
              className={`px-4 py-2 rounded-lg border ${borderColor} ${
                darkMode ? "bg-slate-700 text-white" : "bg-white"
              }`}
            />
            <input
              type="text"
              placeholder="Data Limit (e.g., 1 GB)"
              value={newPackage.dataLimit || ""}
              onChange={(e) => setNewPackage({ ...newPackage, dataLimit: e.target.value })}
              className={`px-4 py-2 rounded-lg border ${borderColor} ${
                darkMode ? "bg-slate-700 text-white" : "bg-white"
              }`}
            />
            <input
              type="number"
              placeholder="Price"
              value={newPackage.price || ""}
              onChange={(e) => setNewPackage({ ...newPackage, price: Number(e.target.value) })}
              className={`px-4 py-2 rounded-lg border ${borderColor} ${
                darkMode ? "bg-slate-700 text-white" : "bg-white"
              }`}
            />
            <textarea
              placeholder="Description"
              value={newPackage.description || ""}
              onChange={(e) => setNewPackage({ ...newPackage, description: e.target.value })}
              className={`col-span-1 md:col-span-2 px-4 py-2 rounded-lg border ${borderColor} ${
                darkMode ? "bg-slate-700 text-white" : "bg-white"
              }`}
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleAddPackage}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Save className="w-4 h-4" /> Create
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewPackage({
                  name: "",
                  duration: "",
                  dataLimit: "",
                  price: 0,
                  description: "",
                  active: true,
                });
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`${cardBg} border ${borderColor} rounded-lg p-6 space-y-4 transition-all hover:shadow-lg`}
          >
            {editingId === pkg.id && editData ? (
              // Edit Mode
              <div className="space-y-3">
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg border ${borderColor} ${
                    darkMode ? "bg-slate-700 text-white" : "bg-white"
                  }`}
                />
                <input
                  type="text"
                  value={editData.duration}
                  onChange={(e) => setEditData({ ...editData, duration: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg border ${borderColor} ${
                    darkMode ? "bg-slate-700 text-white" : "bg-white"
                  }`}
                />
                <input
                  type="text"
                  value={editData.dataLimit}
                  onChange={(e) => setEditData({ ...editData, dataLimit: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg border ${borderColor} ${
                    darkMode ? "bg-slate-700 text-white" : "bg-white"
                  }`}
                />
                <input
                  type="number"
                  value={editData.price}
                  onChange={(e) => setEditData({ ...editData, price: Number(e.target.value) })}
                  className={`w-full px-3 py-2 rounded-lg border ${borderColor} ${
                    darkMode ? "bg-slate-700 text-white" : "bg-white"
                  }`}
                />
                <textarea
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  className={`w-full px-3 py-2 rounded-lg border ${borderColor} ${
                    darkMode ? "bg-slate-700 text-white" : "bg-white"
                  }`}
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    <Save className="w-4 h-4" /> Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                  >
                    <X className="w-4 h-4" /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <>
                <div>
                  <h3 className={`text-xl font-bold ${textPrimary} mb-2`}>{pkg.name}</h3>
                  <p className={textSecondary}>{pkg.description}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className={textSecondary}>Duration:</span>
                    <span className={`font-semibold ${textPrimary}`}>{pkg.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={textSecondary}>Data:</span>
                    <span className={`font-semibold ${textPrimary}`}>{pkg.dataLimit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={textSecondary}>Price:</span>
                    <span className="font-semibold text-green-600">${pkg.price}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(pkg)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Edit2 className="w-4 h-4" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(pkg.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
