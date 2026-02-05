import React from 'react';
import { X, Check, Clock, DollarSign, Users, Bell } from 'lucide-react';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const notifications = [
  {
    id: 1,
    type: 'payment',
    icon: DollarSign,
    title: 'New Payment Received',
    titleBn: 'নতুন পেমেন্ট পেয়েছেন',
    message: 'Rahim Ahmed submitted ৳50 payment via bKash',
    time: '2 minutes ago',
    unread: true,
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    id: 2,
    type: 'user',
    icon: Users,
    title: 'New User Signup',
    titleBn: 'নতুন ইউজার সাইনআপ',
    message: 'Fatima Khan registered for 3 Hours package',
    time: '15 minutes ago',
    unread: true,
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 3,
    type: 'pending',
    icon: Clock,
    title: 'Payment Pending',
    titleBn: 'পেন্ডিং পেমেন্ট',
    message: '5 payments are waiting for approval',
    time: '1 hour ago',
    unread: true,
    gradient: 'from-orange-500 to-red-600',
  },
  {
    id: 4,
    type: 'payment',
    icon: Check,
    title: 'Payment Approved',
    titleBn: 'পেমেন্ট অনুমোদিত',
    message: 'Karim Hossain\'s payment has been approved',
    time: '2 hours ago',
    unread: false,
    gradient: 'from-purple-500 to-pink-600',
  },
];

export default function NotificationPanel({ isOpen, onClose }: NotificationPanelProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-30 z-40"
        onClick={onClose}
      ></div>

      {/* Panel */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Notifications</h2>
                <p className="text-sm text-white/80">নোটিফিকেশন</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <button className="px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-lg text-sm font-medium hover:bg-white/30 transition-colors">
              All
            </button>
            <button className="px-3 py-1.5 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
              Unread
            </button>
            <button className="px-3 py-1.5 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
              Archive
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="overflow-y-auto h-[calc(100vh-180px)] p-4 space-y-3">
          {notifications.map((notification) => {
            const Icon = notification.icon;
            return (
              <div
                key={notification.id}
                className={`p-4 rounded-xl border transition-all hover:shadow-md cursor-pointer ${
                  notification.unread
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
                    : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 bg-gradient-to-br ${notification.gradient} rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm">
                        {notification.title}
                      </h3>
                      {notification.unread && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500">{notification.time}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50 border-t border-gray-200">
          <button className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all">
            Mark All as Read
          </button>
        </div>
      </div>
    </>
  );
}
