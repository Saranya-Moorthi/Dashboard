import React from 'react';
import { Menu, Search, Bell, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth();

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Admin':
        return 'bg-red-100 text-red-800';
      case 'Waiter':
        return 'bg-blue-100 text-blue-800';
      case 'Customer':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <header className="bg-white border-b border-orange-200 shadow-sm">
      <div className="flex items-center justify-between px-4 py-4 lg:px-6">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-3 rounded-xl hover:bg-orange-50 text-gray-600 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="hidden lg:block">
            <h1 className="text-2xl font-bold text-gray-900">Restaurant Dashboard</h1>
            <p className="text-orange-600 text-sm font-medium">Welcome back, {user?.name}! 👋</p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="hidden md:flex items-center space-x-3 bg-orange-50 rounded-xl px-4 py-3 border border-orange-100">
            <Search className="w-5 h-5 text-orange-400" />
            <input
              type="text"
              placeholder="Search dishes, tables..."
              className="bg-transparent text-sm text-gray-700 placeholder-orange-400 focus:outline-none w-48"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-3 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-colors">
            <Bell className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">3</span>
            </div>
          </button>

          {/* Settings */}
          <button className="p-3 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-colors">
            <Settings className="w-6 h-6" />
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3 bg-orange-50 rounded-xl px-4 py-2 border border-orange-100">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-10 h-10 rounded-xl border-2 border-orange-200"
            />
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
              <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(user?.role || '')}`}>
                {user?.role}
              </span>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={logout}
            className="p-3 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            title="Logout"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;