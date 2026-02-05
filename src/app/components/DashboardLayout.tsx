import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Wifi,
  Users,
  UserPlus,
  WifiOff,
  Package,
  Globe,
  BarChart3,
  Settings as SettingsIcon,
  ChevronDown,
  Menu,
  X,
  Server,
  ImageIcon,
  Layout,
  Moon,
  Sun,
  Bell,
  LogOut,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { NotificationsPanel } from "./NotificationsPanel";
import { useApp } from "../context/AppContext";
import { CreditCard, Plug } from "lucide-react";

export function DashboardLayout() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { showNotification } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [hotspotOpen, setHotspotOpen] = useState(false);
  const [usersOpen, setUsersOpen] = useState(false);
  const [systemOpen, setSystemOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      // Clear any session data
      localStorage.removeItem('admin_session');
      localStorage.removeItem('auth_token');
      
      showNotification('Logged out successfully', 'success');
      
      // Redirect to login page after a short delay
      setTimeout(() => {
        window.location.href = '/login';
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <aside
        className={`bg-gradient-to-b from-emerald-600 to-emerald-700 dark:from-emerald-700 dark:to-emerald-900 text-white transition-all duration-300 shadow-xl ${
          sidebarOpen ? "w-64" : "w-0"
        } overflow-hidden fixed lg:relative h-full z-50`}
      >
        <div className="p-4 border-b border-emerald-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">SKYNITY</h1>
              <p className="text-emerald-200 text-xs mt-1">Hotspot Manager v2.0</p>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden hover:bg-emerald-700 p-1 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-120px)]">
          <Link
            to="/"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all $${
              isActive("/")
                ? "bg-white text-emerald-600 shadow-md"
                : "hover:bg-emerald-700/50"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </Link>

          {/* System Menu */}
          <div>
            <button
              onClick={() => setSystemOpen(!systemOpen)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-emerald-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Server className="w-5 h-5" />
                <span className="font-medium">System</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  systemOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {systemOpen && (
              <div className="ml-8 mt-1 space-y-1">
                <Link
                  to="/routers"
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
                    isActive("/routers")
                      ? "bg-white text-emerald-600 shadow-md"
                      : "hover:bg-emerald-700/50"
                  }`}
                >
                  <Server className="w-4 h-4" />
                  <span>Add Router</span>
                </Link>
                <Link
                  to="/files"
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
                    isActive("/files")
                      ? "bg-white text-emerald-600 shadow-md"
                      : "hover:bg-emerald-700/50"
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Upload Logo</span>
                </Link>
                <Link
                  to="/template-editor"
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
                    isActive("/template-editor")
                      ? "bg-white text-emerald-600 shadow-md"
                      : "hover:bg-emerald-700/50"
                  }`}
                >
                  <Layout className="w-4 h-4" />
                  <span>Template Editor</span>
                </Link>
                <Link
                  to="/settings"
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
                    isActive("/settings")
                      ? "bg-white text-emerald-600 shadow-md"
                      : "hover:bg-emerald-700/50"
                  }`}
                >
                  <SettingsIcon className="w-4 h-4" />
                  <span>Settings</span>
                </Link>
              </div>
            )}
          </div>

          {/* Hotspot Menu */}
          <div>
            <button
              onClick={() => setHotspotOpen(!hotspotOpen)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-emerald-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Wifi className="w-5 h-5" />
                <span className="font-medium">Hotspot</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  hotspotOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {hotspotOpen && (
              <div className="ml-8 mt-1 space-y-1">
                <Link
                  to="/hotspot-active"
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
                    isActive("/hotspot-active")
                      ? "bg-white text-emerald-600 shadow-md"
                      : "hover:bg-emerald-700/50"
                  }`}
                >
                  <WifiOff className="w-4 h-4" />
                  <span>Active Sessions</span>
                </Link>
                <Link
                  to="/session-settings"
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
                    isActive("/session-settings")
                      ? "bg-white text-emerald-600 shadow-md"
                      : "hover:bg-emerald-700/50"
                  }`}
                >
                  <SettingsIcon className="w-4 h-4" />
                  <span>Session Settings</span>
                </Link>
              </div>
            )}
          </div>

          {/* Users Menu */}
          <div>
            <button
              onClick={() => setUsersOpen(!usersOpen)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-emerald-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5" />
                <span className="font-medium">Users</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  usersOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {usersOpen && (
              <div className="ml-8 mt-1 space-y-1">
                <Link
                  to="/users"
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
                    isActive("/users")
                      ? "bg-white text-emerald-600 shadow-md"
                      : "hover:bg-emerald-700/50"
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>User List</span>
                </Link>
                <Link
                  to="/generate-user"
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
                    isActive("/generate-user")
                      ? "bg-white text-emerald-600 shadow-md"
                      : "hover:bg-emerald-700/50"
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Generate User</span>
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/packages"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive("/packages")
                ? "bg-white text-emerald-600 shadow-md"
                : "hover:bg-emerald-700/50"
            }`}
          >
            <Package className="w-5 h-5" />
            <span className="font-medium">Packages</span>
          </Link>

          <Link
            to="/portal"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive("/portal")
                ? "bg-white text-emerald-600 shadow-md"
                : "hover:bg-emerald-700/50"
            }`}
          >
            <Globe className="w-5 h-5" />
            <span className="font-medium">Portal Page</span>
          </Link>

          <Link
            to="/analytics"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive("/analytics")
                ? "bg-white text-emerald-600 shadow-md"
                : "hover:bg-emerald-700/50"
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="font-medium">Analytics</span>
          </Link>

          <Link
            to="/payment"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive("/payment")
                ? "bg-white text-emerald-600 shadow-md"
                : "hover:bg-emerald-700/50"
            }`}
          >
            <CreditCard className="w-5 h-5" />
            <span className="font-medium">Payment</span>
          </Link>

          <Link
            to="/integrations"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive("/integrations")
                ? "bg-white text-emerald-600 shadow-md"
                : "hover:bg-emerald-700/50"
            }`}
          >
            <Plug className="w-5 h-5" />
            <span className="font-medium">Integrations</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>

              {/* Notifications */}
              <NotificationsPanel />

              {/* User Info */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Admin User
                  </p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    System Online
                  </p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900">
          <Outlet />
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
