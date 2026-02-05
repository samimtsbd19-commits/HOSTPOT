import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, DollarSign, Download, Calendar } from 'lucide-react';

const dailyRevenue = [
  { date: 'Feb 1', revenue: 12500, users: 45 },
  { date: 'Feb 2', revenue: 15200, users: 52 },
  { date: 'Feb 3', revenue: 18900, users: 63 },
  { date: 'Feb 4', revenue: 14300, users: 48 },
  { date: 'Feb 5', revenue: 22100, users: 71 },
];

const packageRevenue = [
  { name: '1 Hour', revenue: 15000, users: 750, color: '#3B82F6' },
  { name: '3 Hours', revenue: 28000, users: 933, color: '#8B5CF6' },
  { name: '1 Day', revenue: 52000, users: 1040, color: '#10B981' },
  { name: '7 Days', revenue: 98000, users: 490, color: '#F59E0B' },
  { name: '30 Days', revenue: 125000, users: 250, color: '#EF4444' },
];

const paymentMethods = [
  { name: 'bKash', value: 45, color: '#E91E63' },
  { name: 'Nagad', value: 32, color: '#FF9800' },
  { name: 'Rocket', value: 23, color: '#9C27B0' },
];

const hourlyData = [
  { hour: '00:00', users: 12 },
  { hour: '03:00', users: 8 },
  { hour: '06:00', users: 15 },
  { hour: '09:00', users: 45 },
  { hour: '12:00', users: 89 },
  { hour: '15:00', users: 125 },
  { hour: '18:00', users: 156 },
  { hour: '21:00', users: 98 },
];

export default function Reports() {
  const [dateRange, setDateRange] = useState('7days');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-500 mt-1">Detailed insights and performance metrics</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="today">Today</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="custom">Custom Range</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">৳3,18,000</p>
              <p className="text-sm text-green-600 mt-1">+18.5% from last period</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Users</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">3,463</p>
              <p className="text-sm text-green-600 mt-1">+12.3% from last period</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg. Revenue/User</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">৳91.82</p>
              <p className="text-sm text-green-600 mt-1">+5.2% from last period</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Sessions</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">856</p>
              <p className="text-sm text-orange-600 mt-1">Current online users</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Trend */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900">Revenue & User Trend</h2>
          <p className="text-sm text-gray-500">Daily revenue and user acquisition</p>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={dailyRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="date" stroke="#6B7280" style={{ fontSize: '12px' }} />
            <YAxis yAxisId="left" stroke="#6B7280" style={{ fontSize: '12px' }} />
            <YAxis yAxisId="right" orientation="right" stroke="#6B7280" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '8px' }}
            />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#8B5CF6" strokeWidth={2} name="Revenue (৳)" />
            <Line yAxisId="right" type="monotone" dataKey="users" stroke="#10B981" strokeWidth={2} name="New Users" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Package Revenue */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900">Revenue by Package</h2>
            <p className="text-sm text-gray-500">Package-wise revenue breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={packageRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#6B7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                formatter={(value) => ['৳' + value, 'Revenue']}
              />
              <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                {packageRevenue.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900">Payment Method Distribution</h2>
            <p className="text-sm text-gray-500">Preferred payment methods</p>
          </div>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={paymentMethods}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  dataKey="value"
                >
                  {paymentMethods.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value + '%', 'Share']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Hourly Usage */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900">Hourly Usage Pattern</h2>
          <p className="text-sm text-gray-500">Peak hours and user activity</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={hourlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="hour" stroke="#6B7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #E5E7EB', borderRadius: '8px' }}
              formatter={(value) => [value, 'Active Users']}
            />
            <Bar dataKey="users" fill="#3B82F6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top Performers */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-gray-900">Top Revenue Packages</h2>
            <p className="text-sm text-gray-500">Best performing packages</p>
          </div>
          <div className="space-y-3">
            {packageRevenue.slice().sort((a, b) => b.revenue - a.revenue).slice(0, 5).map((pkg, index) => (
              <div key={pkg.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{pkg.name}</p>
                    <p className="text-sm text-gray-500">{pkg.users} users</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">৳{pkg.revenue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-gray-900">Quick Stats</h2>
            <p className="text-sm text-gray-500">Key performance indicators</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Conversion Rate</span>
              <span className="font-bold text-green-600">94.2%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Avg. Session Duration</span>
              <span className="font-bold text-gray-900">4h 23m</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Total Data Consumed</span>
              <span className="font-bold text-gray-900">1.2 TB</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Return Customer Rate</span>
              <span className="font-bold text-purple-600">67.8%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Avg. Response Time</span>
              <span className="font-bold text-gray-900">8 minutes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}