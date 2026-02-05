import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Wifi,
  Users,
  UserCircle,
  Ticket,
  ScrollText,
  Activity,
  Server,
  Network,
  BarChart3,
  FileText,
  Settings,
  Info,
  ChevronDown,
  Menu,
  Search,
  LogOut,
  Bell,
  User,
} from "lucide-react";

export function Layout() {
  const location = useLocation();
  const [logExpanded, setLogExpanded] = useState(false);
  const [systemExpanded, setSystemExpanded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-72" : "w-0"
        } bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white transition-all duration-300 overflow-hidden flex flex-col shadow-2xl`}
      >
        {/* Brand Header */}
        <div className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <Wifi className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">SKYNITY</h1>
              <p className="text-xs text-blue-100">Hotspot Manager</p>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="px-6 py-4 bg-slate-800/50 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Laksemadi Guko</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <Link
            to="/"
            className={`flex items-center px-4 py-3 rounded-lg mb-1 hover:bg-slate-700/50 transition-all ${
              isActive("/") ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : ""
            }`}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            <span className="font-medium">Dashboard</span>
          </Link>

          <Link
            to="/hotspot"
            className={`flex items-center px-4 py-3 rounded-lg mb-1 hover:bg-slate-700/50 transition-all ${
              isActive("/hotspot") ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : ""
            }`}
          >
            <Wifi className="w-5 h-5 mr-3" />
            <span className="font-medium">Hotspot</span>
          </Link>

          <Link
            to="/users"
            className={`flex items-center px-4 py-3 rounded-lg mb-1 hover:bg-slate-700/50 transition-all ${
              isActive("/users") ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : ""
            }`}
          >
            <Users className="w-5 h-5 mr-3" />
            <span className="font-medium">Users</span>
          </Link>

          <Link
            to="/user-profile"
            className={`flex items-center px-4 py-3 rounded-lg mb-1 hover:bg-slate-700/50 transition-all ${
              isActive("/user-profile") ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : ""
            }`}
          >
            <UserCircle className="w-5 h-5 mr-3" />
            <span className="font-medium">User Profiles</span>
          </Link>

          <Link
            to="/vouchers"
            className={`flex items-center px-4 py-3 rounded-lg mb-1 hover:bg-slate-700/50 transition-all ${
              isActive("/vouchers") ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : ""
            }`}
          >
            <Ticket className="w-5 h-5 mr-3" />
            <span className="font-medium">Vouchers</span>
          </Link>

          {/* Log Menu with Submenu */}
          <div className="mb-1">
            <button
              onClick={() => setLogExpanded(!logExpanded)}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-lg hover:bg-slate-700/50 transition-all ${
                isActive("/log") || isActive("/active-users") ? "bg-slate-700/50" : ""
              }`}
            >
              <div className="flex items-center">
                <ScrollText className="w-5 h-5 mr-3" />
                <span className="font-medium">Log</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  logExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
            {logExpanded && (
              <div className="ml-4 mt-1 space-y-1">
                <Link
                  to="/log"
                  className={`flex items-center px-4 py-2 rounded-lg text-sm hover:bg-slate-700/50 transition-all ${
                    isActive("/log") ? "bg-slate-700/50 text-blue-400" : "text-gray-300"
                  }`}
                >
                  <span>App Log</span>
                </Link>
                <Link
                  to="/active-users"
                  className={`flex items-center px-4 py-2 rounded-lg text-sm hover:bg-slate-700/50 transition-all ${
                    isActive("/active-users") ? "bg-slate-700/50 text-blue-400" : "text-gray-300"
                  }`}
                >
                  <span>Active Users</span>
                </Link>
              </div>
            )}
          </div>

          {/* System Menu with Submenu */}
          <div className="mb-1">
            <button
              onClick={() => setSystemExpanded(!systemExpanded)}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-lg hover:bg-slate-700/50 transition-all ${
                isActive("/system") ||
                isActive("/dhcp-leases") ||
                isActive("/traffic-monitor")
                  ? "bg-slate-700/50"
                  : ""
              }`}
            >
              <div className="flex items-center">
                <Server className="w-5 h-5 mr-3" />
                <span className="font-medium">System</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  systemExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
            {systemExpanded && (
              <div className="ml-4 mt-1 space-y-1">
                <Link
                  to="/system"
                  className={`flex items-center px-4 py-2 rounded-lg text-sm hover:bg-slate-700/50 transition-all ${
                    isActive("/system") ? "bg-slate-700/50 text-blue-400" : "text-gray-300"
                  }`}
                >
                  <span>System Info</span>
                </Link>
                <Link
                  to="/dhcp-leases"
                  className={`flex items-center px-4 py-2 rounded-lg text-sm hover:bg-slate-700/50 transition-all ${
                    isActive("/dhcp-leases") ? "bg-slate-700/50 text-blue-400" : "text-gray-300"
                  }`}
                >
                  <span>DHCP Leases</span>
                </Link>
                <Link
                  to="/traffic-monitor"
                  className={`flex items-center px-4 py-2 rounded-lg text-sm hover:bg-slate-700/50 transition-all ${
                    isActive("/traffic-monitor") ? "bg-slate-700/50 text-blue-400" : "text-gray-300"
                  }`}
                >
                  <span>Traffic Monitor</span>
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/report"
            className={`flex items-center px-4 py-3 rounded-lg mb-1 hover:bg-slate-700/50 transition-all ${
              isActive("/report") ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : ""
            }`}
          >
            <FileText className="w-5 h-5 mr-3" />
            <span className="font-medium">Report</span>
          </Link>

          <Link
            to="/settings"
            className={`flex items-center px-4 py-3 rounded-lg mb-1 hover:bg-slate-700/50 transition-all ${
              isActive("/settings") ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : ""
            }`}
          >
            <Settings className="w-5 h-5 mr-3" />
            <span className="font-medium">Settings</span>
          </Link>

          <Link
            to="/about"
            className={`flex items-center px-4 py-3 rounded-lg mb-1 hover:bg-slate-700/50 transition-all ${
              isActive("/about") ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : ""
            }`}
          >
            <Info className="w-5 h-5 mr-3" />
            <span className="font-medium">About</span>
          </Link>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700/50">
          <button className="flex items-center gap-2 w-full px-4 py-2 rounded-lg hover:bg-slate-700/50 transition-all text-red-400">
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between border-b">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {location.pathname === "/" ? "Dashboard" : 
                 location.pathname.slice(1).split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
              </h2>
              <p className="text-xs text-gray-500">Welcome back, Laksemadi</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-gray-100 text-gray-800 pl-10 pr-4 py-2 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
            </div>
            
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="h-8 w-px bg-gray-300"></div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}