import { useState } from "react";
import { Edit2, Save, X } from "lucide-react";

interface PortalTemplate {
  id: string;
  title: string;
  description: string;
  content: string;
  active: boolean;
}

export default function Portal() {
  const [darkMode, setDarkMode] = useState(false);
  const [templates, setTemplates] = useState<PortalTemplate[]>([
    {
      id: "1",
      title: "Login Page",
      description: "Portal login template",
      content: "Welcome to our hotspot portal. Please login to continue.",
      active: true,
    },
    {
      id: "2",
      title: "Dashboard",
      description: "User dashboard template",
      content: "Welcome to your dashboard. Manage your account and packages.",
      active: true,
    },
    {
      id: "3",
      title: "Packages",
      description: "Package selection template",
      content: "Choose your internet package from our available options.",
      active: true,
    },
    {
      id: "4",
      title: "Payment",
      description: "Payment page template",
      content: "Secure payment gateway for internet packages.",
      active: true,
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<PortalTemplate | null>(null);

  const bgClass = darkMode ? "bg-slate-900" : "bg-slate-50";
  const cardBg = darkMode ? "bg-slate-800" : "bg-white";
  const textPrimary = darkMode ? "text-white" : "text-gray-900";
  const textSecondary = darkMode ? "text-slate-400" : "text-gray-600";
  const borderColor = darkMode ? "border-slate-700" : "border-gray-200";

  const handleEdit = (template: PortalTemplate) => {
    setEditingId(template.id);
    setEditData({ ...template });
  };

  const handleSave = () => {
    if (editData) {
      setTemplates(templates.map((t) => (t.id === editData.id ? editData : t)));
      setEditingId(null);
      setEditData(null);
    }
  };

  const handleToggle = (id: string) => {
    setTemplates(
      templates.map((t) => (t.id === id ? { ...t, active: !t.active } : t))
    );
  };

  return (
    <div className={`${bgClass} p-6 min-h-screen space-y-6`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-3xl font-bold ${textPrimary}`}>Portal Templates</h1>
          <p className={textSecondary}>Manage portal pages and content</p>
        </div>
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
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`${cardBg} border ${borderColor} rounded-lg p-6 space-y-4 transition-all hover:shadow-lg`}
          >
            {editingId === template.id && editData ? (
              // Edit Mode
              <div className="space-y-4">
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg border ${borderColor} text-lg font-bold ${
                    darkMode ? "bg-slate-700 text-white" : "bg-white"
                  }`}
                  placeholder="Template Title"
                />
                <input
                  type="text"
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg border ${borderColor} ${
                    darkMode ? "bg-slate-700 text-white" : "bg-white"
                  }`}
                  placeholder="Description"
                />
                <textarea
                  value={editData.content}
                  onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                  rows={5}
                  className={`w-full px-4 py-2 rounded-lg border ${borderColor} ${
                    darkMode ? "bg-slate-700 text-white" : "bg-white"
                  }`}
                  placeholder="Template content..."
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    <Save className="w-4 h-4" /> Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                  >
                    <X className="w-4 h-4" /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className={`text-xl font-bold ${textPrimary}`}>
                      {template.title}
                    </h3>
                    <p className={textSecondary}>{template.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={template.active}
                        onChange={() => handleToggle(template.id)}
                        className="rounded"
                      />
                      <span className={`text-sm font-medium ${textSecondary}`}>
                        {template.active ? "Active" : "Inactive"}
                      </span>
                    </label>
                  </div>
                </div>

                <div
                  className={`p-4 rounded-lg border ${borderColor} ${
                    darkMode ? "bg-slate-700" : "bg-gray-50"
                  } max-h-40 overflow-y-auto`}
                >
                  <p className={textSecondary}>{template.content}</p>
                </div>

                <button
                  onClick={() => handleEdit(template)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Edit2 className="w-4 h-4" /> Edit Template
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Settings Section */}
      <div className={`${cardBg} border ${borderColor} rounded-lg p-6 space-y-4`}>
        <h2 className={`text-xl font-bold ${textPrimary}`}>Portal Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-medium ${textSecondary} mb-2`}>
              Portal Name
            </label>
            <input
              type="text"
              placeholder="Hotspot Portal"
              className={`w-full px-4 py-2 rounded-lg border ${borderColor} ${
                darkMode ? "bg-slate-700 text-white" : "bg-white"
              }`}
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${textSecondary} mb-2`}>
              Portal URL
            </label>
            <input
              type="text"
              placeholder="https://portal.example.com"
              className={`w-full px-4 py-2 rounded-lg border ${borderColor} ${
                darkMode ? "bg-slate-700 text-white" : "bg-white"
              }`}
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${textSecondary} mb-2`}>
              Support Email
            </label>
            <input
              type="email"
              placeholder="support@example.com"
              className={`w-full px-4 py-2 rounded-lg border ${borderColor} ${
                darkMode ? "bg-slate-700 text-white" : "bg-white"
              }`}
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${textSecondary} mb-2`}>
              Support Phone
            </label>
            <input
              type="tel"
              placeholder="+1 (555) 000-0000"
              className={`w-full px-4 py-2 rounded-lg border ${borderColor} ${
                darkMode ? "bg-slate-700 text-white" : "bg-white"
              }`}
            />
          </div>
        </div>
        <div>
          <label className={`block text-sm font-medium ${textSecondary} mb-2`}>
            Portal Description
          </label>
          <textarea
            placeholder="Welcome to our hotspot portal. This is where users can purchase and manage their internet packages."
            rows={4}
            className={`w-full px-4 py-2 rounded-lg border ${borderColor} ${
              darkMode ? "bg-slate-700 text-white" : "bg-white"
            }`}
          />
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Save Settings
          </button>
          <button className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
            Reset to Default
          </button>
        </div>
      </div>
    </div>
  );
}
