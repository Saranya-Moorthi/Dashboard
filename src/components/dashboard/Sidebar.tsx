import React from 'react';
import { 
  Hotel, 
  BarChart3, 
  ChefHat, 
  BookOpen, 
  Table2,
  Monitor,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { MenuItem } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, currentPage, onPageChange }) => {
  const { user } = useAuth();

  const getMenuItems = (): MenuItem[] => {
    const baseItems: MenuItem[] = [
      { icon: BarChart3, label: 'Dashboard', path: 'dashboard', roles: ['Admin', 'Waiter', 'Customer'] },
      { icon: ChefHat, label: 'Dishes', path: 'dishes', roles: ['Admin', 'Waiter', 'Customer'] },
    ];

    // Add role-specific items
    if (user?.role === 'Admin' || user?.role === 'Waiter') {
      baseItems.push(
        { icon: BookOpen, label: 'Recipes', path: 'recipes', roles: ['Admin', 'Waiter'] },
        { icon: Table2, label: 'Tables', path: 'tables', roles: ['Admin', 'Waiter'] },
        { icon: Monitor, label: 'Category', path: 'categories', roles: ['Admin'] }
      );
    }

    return baseItems.filter(item => item.roles.includes(user?.role || ''));
  };

  const menuItems = getMenuItems();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-orange-200 shadow-2xl transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 lg:z-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-orange-100 bg-gradient-to-r from-orange-500 to-amber-600">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <Hotel className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-white">HotelPro</span>
              <p className="text-orange-100 text-sm">Restaurant Management</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-orange-100 bg-orange-50">
          <div className="flex items-center space-x-3">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-12 h-12 rounded-xl border-2 border-orange-200"
            />
            <div>
              <p className="font-semibold text-gray-900">{user?.name}</p>
              <p className="text-sm text-orange-600 font-medium">{user?.role}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => {
                    onPageChange(item.path);
                    onClose();
                  }}
                  className={`w-full flex items-center space-x-4 px-4 py-4 rounded-xl text-left transition-all duration-200 ${
                    currentPage === item.path
                      ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600 hover:transform hover:scale-105'
                  }`}
                >
                  <item.icon className="w-6 h-6" />
                  <span className="font-semibold">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-orange-100">
          <div className="text-center text-xs text-gray-500">
            <p>© 2025 HotelPro</p>
            <p>Restaurant Management System</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;