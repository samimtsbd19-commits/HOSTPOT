import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { mikrotikService, User, Voucher, Session, RouterStats } from '../services/mikrotik';

interface AppContextType {
  // Router connection
  isConnected: boolean;
  connectionStatus: string;
  routerStats: RouterStats | null;
  routerIdentity: any;
  routerInterfaces: any[];
  testConnection: () => Promise<void>;
  rebootRouter: () => Promise<void>;
  getRouterIdentity: () => Promise<void>;
  getRouterInterfaces: () => Promise<void>;
  
  // Users management
  users: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  createUser: (userData: Partial<User>) => Promise<void>;
  deleteUser: (username: string) => Promise<void>;
  
  // Voucher generation
  vouchers: Voucher[];
  generateVouchers: (quantity: number, options: any) => Promise<void>;
  
  // Sessions
  sessions: Session[];
  fetchSessions: () => Promise<void>;
  disconnectUser: (username: string) => Promise<void>;
  
  // Statistics
  trafficData: any[];
  fetchTrafficData: () => Promise<void>;
  
  // UI state
  selectedUsers: string[];
  setSelectedUsers: (users: string[]) => void;
  
  // Database operations
  clearDemoData: () => void;
  clearAllData: () => Promise<void>;
  refreshAllData: () => Promise<void>;
  exportDatabase: () => void;
  importDatabase: (file: File) => void;
  
  // Notifications
  showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('Disconnected');
  const [routerStats, setRouterStats] = useState<RouterStats | null>(null);
  const [routerIdentity, setRouterIdentity] = useState<any>(null);
  const [routerInterfaces, setRouterInterfaces] = useState<any[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [trafficData, setTrafficData] = useState<any[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Test connection to router
  const testConnection = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await mikrotikService.testConnection();
      setIsConnected(result.success);
      setConnectionStatus(result.message);
      showNotification(result.message, result.success ? 'success' : 'error');
    } catch (error) {
      setIsConnected(false);
      setConnectionStatus('Connection failed');
      setError('Failed to connect to router');
      showNotification('Failed to connect to router', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Get router identity
  const getRouterIdentity = async () => {
    try {
      const identity = await mikrotikService.getRouterIdentity();
      setRouterIdentity(identity);
      showNotification('Router identity retrieved', 'success');
    } catch (error) {
      showNotification('Failed to get router identity', 'error');
    }
  };

  // Get router interfaces
  const getRouterInterfaces = async () => {
    try {
      const interfaces = await mikrotikService.getInterfaces();
      setRouterInterfaces(interfaces);
      showNotification('Router interfaces retrieved', 'success');
    } catch (error) {
      showNotification('Failed to get router interfaces', 'error');
    }
  };

  // Reboot router
  const rebootRouter = async () => {
    if (confirm('Are you sure you want to reboot the router? This will disconnect all users.')) {
      try {
        setLoading(true);
        const result = await mikrotikService.rebootRouter();
        showNotification(result.message, result.success ? 'success' : 'error');
        
        // Refresh data after reboot
        setTimeout(() => {
          fetchAllData();
        }, 5000);
      } catch (error) {
        showNotification('Failed to reboot router', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  // Fetch router statistics
  const fetchRouterStats = async () => {
    try {
      const stats = await mikrotikService.getRouterStats();
      setRouterStats(stats);
    } catch (err) {
      console.error('Failed to fetch router stats:', err);
    }
  };

  // Fetch users
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const usersData = await mikrotikService.getUsers();
      setUsers(usersData);
    } catch (err) {
      setError('Failed to fetch users');
      showNotification('Failed to fetch users', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Create user
  const createUser = async (userData: Partial<User>) => {
    setLoading(true);
    setError(null);
    try {
      const newUser = await mikrotikService.createUser(userData);
      setUsers(prev => [...prev, newUser]);
      showNotification('User created successfully', 'success');
    } catch (err) {
      setError('Failed to create user');
      showNotification('Failed to create user', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Delete user
  const deleteUser = async (username: string) => {
    setLoading(true);
    setError(null);
    try {
      await mikrotikService.deleteUser(username);
      setUsers(prev => prev.filter(user => user.name !== username));
      showNotification('User deleted successfully', 'success');
    } catch (err) {
      setError('Failed to delete user');
      showNotification('Failed to delete user', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Generate vouchers
  const generateVouchers = async (quantity: number, options: any) => {
    setLoading(true);
    setError(null);
    try {
      const newVouchers = await mikrotikService.generateVouchers(quantity, options);
      setVouchers(prev => [...prev, ...newVouchers]);
      showNotification(`${quantity} vouchers generated successfully`, 'success');
    } catch (err) {
      setError('Failed to generate vouchers');
      showNotification('Failed to generate vouchers', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Fetch sessions
  const fetchSessions = async () => {
    setLoading(true);
    setError(null);
    try {
      const sessionsData = await mikrotikService.getActiveSessions();
      setSessions(sessionsData);
    } catch (err) {
      setError('Failed to fetch sessions');
      showNotification('Failed to fetch sessions', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Disconnect user
  const disconnectUser = async (username: string) => {
    setLoading(true);
    setError(null);
    try {
      await mikrotikService.disconnectUser(username);
      setSessions(prev => prev.filter(session => session.user !== username));
      showNotification('User disconnected successfully', 'success');
    } catch (err) {
      setError('Failed to disconnect user');
      showNotification('Failed to disconnect user', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Fetch traffic data
  const fetchTrafficData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await mikrotikService.getTrafficStats();
      setTrafficData(data);
    } catch (err) {
      setError('Failed to fetch traffic data');
      showNotification('Failed to fetch traffic data', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Show notification
  const showNotification = (message: string, type: 'success' | 'error' | 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Database operations
  const clearDemoData = () => {
    localStorage.removeItem('demoUsers');
    localStorage.removeItem('demoVouchers');
    localStorage.removeItem('demoSessions');
    showNotification('Demo data cleared successfully', 'success');
    fetchAllData();
  };

  const clearAllData = async () => {
    try {
      await mikrotikService.clearAllDemoData();
      await fetchAllData();
      showNotification('All data cleared successfully', 'success');
    } catch (error) {
      showNotification('Failed to clear all data', 'error');
    }
  };

  const fetchAllData = async () => {
    await Promise.all([
      fetchUsers(),
      fetchSessions(),
      fetchTrafficData(),
      fetchRouterStats()
    ]);
  };

  const refreshAllData = async () => {
    try {
      setLoading(true);
      const data = await mikrotikService.refreshAllData();
      setUsers(data.users);
      setSessions(data.sessions);
      setVouchers(data.vouchers);
      showNotification('All data refreshed successfully', 'success');
    } catch (error) {
      showNotification('Failed to refresh data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const exportDatabase = () => {
    const data = {
      users,
      vouchers,
      sessions,
      routerStats,
      trafficData,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skynity-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Database exported successfully', 'success');
  };

  const importDatabase = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        
        if (data.users) setUsers(data.users);
        if (data.vouchers) setVouchers(data.vouchers);
        if (data.sessions) setSessions(data.sessions);
        if (data.routerStats) setRouterStats(data.routerStats);
        if (data.trafficData) setTrafficData(data.trafficData);
        
        showNotification('Database imported successfully', 'success');
      } catch (error) {
        showNotification('Failed to import database', 'error');
      }
    };
    reader.readAsText(file);
  };

  // Initialize connection on mount
  useEffect(() => {
    testConnection();
  }, []);

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    if (isConnected) {
      const interval = setInterval(() => {
        fetchUsers();
        fetchSessions();
        fetchTrafficData();
        fetchRouterStats();
      }, 30000);

      return () => clearInterval(interval);
    }
  }, [isConnected]);

  const value: AppContextType = {
    isConnected,
    connectionStatus,
    routerStats,
    routerIdentity,
    routerInterfaces,
    testConnection,
    rebootRouter,
    getRouterIdentity,
    getRouterInterfaces,
    users,
    loading,
    error,
    fetchUsers,
    createUser,
    deleteUser,
    vouchers,
    generateVouchers,
    sessions,
    fetchSessions,
    disconnectUser,
    trafficData,
    fetchTrafficData,
    selectedUsers,
    setSelectedUsers,
    clearDemoData,
    clearAllData,
    refreshAllData,
    exportDatabase,
    importDatabase,
    showNotification
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-green-500 text-white' :
          notification.type === 'error' ? 'bg-red-500 text-white' :
          'bg-blue-500 text-white'
        }`}>
          {notification.message}
        </div>
      )}
    </AppContext.Provider>
  );
};
