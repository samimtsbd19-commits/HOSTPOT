import React from 'react';
import { Menu, Bell, Search, Lock, Unlock, Activity } from 'lucide-react';
import NotificationPanel from './NotificationPanel';

interface HeaderProps {
  toggleSidebar: () => void;
}

export default function Header({ toggleSidebar }: HeaderProps) {
  const [liveReport, setLiveReport] = React.useState(true);
  const [serverLocked, setServerLocked] = React.useState(false);
  const [notifications, setNotifications] = React.useState(3);
  const [showNotifications, setShowNotifications] = React.useState(false);

  return (
    <>
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <button
              onClick={toggleSidebar}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search users, vouchers, payments..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Report Toggle */}
            <button
              onClick={() => setLiveReport(!liveReport)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
                liveReport
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title="Live Report Enable/Disable"
            >
              <Activity className={`w-4 h-4 ${liveReport ? 'animate-pulse' : ''}`} />
              <span className="hidden md:inline">
                {liveReport ? 'Live Report ON' : 'Live Report OFF'}
              </span>
            </button>

            {/* Server Lock Mode */}
            <button
              onClick={() => setServerLocked(!serverLocked)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-all ${
                serverLocked
                  ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg shadow-red-500/30'
                  : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
              }`}
              title="Server Lock Mode"
            >
              {serverLocked ? (
                <Lock className="w-4 h-4" />
              ) : (
                <Unlock className="w-4 h-4" />
              )}
              <span className="hidden md:inline">
                {serverLocked ? 'Locked' : 'Unlocked'}
              </span>
            </button>

            {/* Notifications */}
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bell className="w-5 h-5" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  {notifications}
                </span>
              )}
            </button>
            
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full text-sm shadow-lg shadow-green-500/30">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="font-medium">MikroTik Connected</span>
            </div>
          </div>
        </div>
      </header>

      {/* Notification Panel */}
      <NotificationPanel 
        isOpen={showNotifications} 
        onClose={() => setShowNotifications(false)} 
      />
    </>
  );
}