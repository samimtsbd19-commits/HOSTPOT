import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  Ticket, 
  CreditCard, 
  Clock, 
  Settings, 
  BarChart3,
  Wifi,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, labelBn: 'ড্যাশবোর্ড' },
  { id: 'active-users', label: 'Active Users', icon: Users, labelBn: 'সক্রিয় ইউজার' },
  { id: 'hotspot-active', label: 'Hotspot Active', icon: Wifi, labelBn: 'হটস্পট সক্রিয়' },
  { id: 'packages', label: 'Packages', icon: Package, labelBn: 'প্যাকেজ' },
  { id: 'vouchers', label: 'Vouchers', icon: Ticket, labelBn: 'ভাউচার' },
  { id: 'pending-payments', label: 'Pending Payments', icon: Clock, labelBn: 'পেন্ডিং পেমেন্ট' },
  { id: 'payment-history', label: 'Payment History', icon: CreditCard, labelBn: 'পেমেন্ট হিস্ট্রি' },
  { id: 'reports', label: 'Reports', icon: BarChart3, labelBn: 'রিপোর্ট' },
  { id: 'mikrotik', label: 'MikroTik Config', icon: Wifi, labelBn: 'মাইক্রোটিক কনফিগ' },
  { id: 'settings', label: 'Settings', icon: Settings, labelBn: 'সেটিংস' },
];

export default function Sidebar({ activePage, setActivePage, isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <aside 
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                <Wifi className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900">SKYNITY</h1>
                <p className="text-xs text-gray-500">Hotspot Manager</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setActivePage(item.id);
                        if (window.innerWidth < 1024) {
                          setIsOpen(false);
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* User info */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                A
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">Admin User</p>
                <p className="text-sm text-gray-500 truncate">admin@skynity.com</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}