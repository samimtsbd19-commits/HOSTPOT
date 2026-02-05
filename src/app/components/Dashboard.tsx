import React from 'react';
import DashboardOverview from './pages/DashboardOverview';
import ActiveUsers from './pages/ActiveUsers';
import HotspotActive from './pages/HotspotActive';
import Packages from './pages/Packages';
import Vouchers from './pages/Vouchers';
import PendingPayments from './pages/PendingPayments';
import PaymentHistory from './pages/PaymentHistory';
import Reports from './pages/Reports';
import MikroTikConfig from './pages/MikroTikConfig';
import Settings from './pages/Settings';

interface DashboardProps {
  activePage: string;
}

export default function Dashboard({ activePage }: DashboardProps) {
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'active-users':
        return <ActiveUsers />;
      case 'hotspot-active':
        return <HotspotActive />;
      case 'packages':
        return <Packages />;
      case 'vouchers':
        return <Vouchers />;
      case 'pending-payments':
        return <PendingPayments />;
      case 'payment-history':
        return <PaymentHistory />;
      case 'reports':
        return <Reports />;
      case 'mikrotik':
        return <MikroTikConfig />;
      case 'settings':
        return <Settings />;
      default:
        return <DashboardOverview />;
    }
  };

  return <div>{renderPage()}</div>;
}
