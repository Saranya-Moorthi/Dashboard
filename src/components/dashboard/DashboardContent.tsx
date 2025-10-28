import React from 'react';
import StatsCards from './StatsCards';
import RecentOrders from './RecentOrders';
import TableStatus from './TableStatus';
import RevenueCard from './RevenueCard';
import PopularDishes from './PopularDishes';
import QuickActions from './QuickActions';
import { useAuth } from '../../context/AuthContext';

const DashboardContent: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <StatsCards />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <RecentOrders />
          {(user?.role === 'Admin' || user?.role === 'Waiter') && <TableStatus />}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {user?.role === 'Admin' && <RevenueCard />}
          <PopularDishes />
          {(user?.role === 'Admin' || user?.role === 'Waiter') && <QuickActions />}
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;