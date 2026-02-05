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
  Router,
  ImageIcon,
  Layout,
  Moon,
  Sun,
  Bell,
  LogOut,
  CreditCard,
  Plug,
  Network,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { NotificationsPanel } from "./NotificationsPanel";
import { useApp } from "../context/AppContext";

export function DashboardLayout() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { showNotification } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Menu state management
  const [routersOpen, setRoutersOpen] = useState(false);
  const [hotspotOpen, setHotspotOpen] = useState(false);
  const [usersOpen, setUsersOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [systemOpen, setSystemOpen] = useState(false);

  const isActive = (path: string) => location.pathname.startsWith(path);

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

  const MenuItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
        isActive(to)
          ? "bg-white text-emerald-600 shadow-md"
          : "hover:bg-emerald-700/50"
      }`}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </Link>
  );

  const MenuGroup = ({
    icon: Icon,
    title,
    open,
    onToggle,
    children
  }: {
    icon: any;
    title: string;
    open: boolean;
    onToggle: () => void;
    children: React.ReactNode
  }) => (
    <div>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-emerald-700/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5" />
          <span className="font-medium">{title}</span>
        </div>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="ml-8 mt-1 space-y-1">
          {children}
        </div>
      )}
    </div>
  );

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
          {/* Dashboard */}
          <Link
            to="/"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              location.pathname === "/"
                ? "bg-white text-emerald-600 shadow-md"
                : "hover:bg-emerald-700/50"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </Link>

          {/* Routers Menu */}
          <MenuGroup
            icon={Router}
            title="Routers"
            open={routersOpen}
            onToggle={() => setRoutersOpen(!routersOpen)}
          >
            <MenuItem to="/routers/management" icon={Network} label="Router Management" />
            <MenuItem to="/routers/session-settings" icon={SettingsIcon} label="Session Settings" />
          </MenuGroup>

          {/* Hotspot Menu */}
          <MenuGroup
            icon={Wifi}
            title="Hotspot"
            open={hotspotOpen}
            onToggle={() => setHotspotOpen(!hotspotOpen)}
          >
            <MenuItem to="/hotspot/active" icon={WifiOff} label="Active Sessions" />
            <MenuItem to="/hotspot/users" icon={Users} label="User Report" />
            <MenuItem to="/hotspot/packages" icon={Package} label="Packages" />
          </MenuGroup>

          {/* Users Menu */}
          <MenuGroup
            icon={Users}
            title="Users"
            open={usersOpen}
            onToggle={() => setUsersOpen(!usersOpen)}
          >
            <MenuItem to="/users/list" icon={Users} label="User List" />
            <MenuItem to="/users/generate" icon={UserPlus} label="Generate Users" />
          </MenuGroup>

          {/* Payment Menu */}
          <MenuGroup
            icon={CreditCard}
            title="Payment"
            open={paymentOpen}
            onToggle={() => setPaymentOpen(!paymentOpen)}
          >
            <MenuItem to="/payment/integration" icon={CreditCard} label="Payment Gateway" />
          </MenuGroup>

          {/* Analytics */}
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

          {/* Portal */}
          <Link
            to="/portal"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive("/portal")
                ? "bg-white text-emerald-600 shadow-md"
                : "hover:bg-emerald-700/50"
            }`}
          >
            <Globe className="w-5 h-5" />
            <span className="font-medium">Portal</span>
          </Link>

          {/* Integrations */}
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

          {/* System Menu */}
          <MenuGroup
            icon={SettingsIcon}
            title="System"
            open={systemOpen}
            onToggle={() => setSystemOpen(!systemOpen)}
          >
            <MenuItem to="/files" icon={ImageIcon} label="Upload Logo" />
            <MenuItem to="/template-editor" icon={Layout} label="Template Editor" />
            <MenuItem to="/settings" icon={SettingsIcon} label="Settings" />
          </MenuGroup>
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
