import React from 'react';
import { ChefHat, Table2, DollarSign, TrendingUp, Users, Clock } from 'lucide-react';
import { getDashboardStats } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

const StatsCards: React.FC = () => {
  const stats = getDashboardStats();
  const { user } = useAuth();

  const getStatsForRole = () => {
    const baseStats = [
      {
        label: 'Total Dishes',
        value: stats.totalDishes,
        change: '+5 this week',
        icon: ChefHat,
        color: 'bg-orange-100 text-orange-600',
        roles: ['Admin', 'Waiter', 'Customer']
      },
      {
        label: 'Active Tables',
        value: stats.totalTables,
        change: 'All operational',
        icon: Table2,
        color: 'bg-blue-100 text-blue-600',
        roles: ['Admin', 'Waiter']
      }
    ];

    if (user?.role === 'Admin') {
      baseStats.push(
        {
          label: 'Monthly Revenue',
          value: `$${stats.totalRevenue.toLocaleString()}`,
          change: '+15% from last month',
          icon: DollarSign,
          color: 'bg-green-100 text-green-600',
          roles: ['Admin']
        },
        {
          label: 'Total Orders',
          value: stats.totalOrders,
          change: '+23 today',
          icon: TrendingUp,
          color: 'bg-purple-100 text-purple-600',
          roles: ['Admin']
        }
      );
    }

    if (user?.role === 'Waiter') {
      baseStats.push(
        {
          label: 'Active Orders',
          value: 12,
          change: '3 pending',
          icon: Clock,
          color: 'bg-yellow-100 text-yellow-600',
          roles: ['Waiter']
        },
        {
          label: 'Customers Served',
          value: 45,
          change: 'Today',
          icon: Users,
          color: 'bg-green-100 text-green-600',
          roles: ['Waiter']
        }
      );
    }

    return baseStats.filter(stat => stat.roles.includes(user?.role || ''));
  };

  const statsToShow = getStatsForRole();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statsToShow.map((stat, index) => (
        <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100 hover:shadow-lg transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              <p className="text-sm text-green-600 mt-2 font-medium">{stat.change}</p>
            </div>
            <div className={`w-14 h-14 ${stat.color} rounded-xl flex items-center justify-center shadow-sm`}>
              <stat.icon className="w-7 h-7" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;