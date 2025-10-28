import React from 'react';
import { Plus, UserPlus, Calendar, ClipboardList, ChefHat, Table2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const QuickActions: React.FC = () => {
  const { user } = useAuth();

  const getActionsForRole = () => {
    if (user?.role === 'Admin') {
      return [
        {
          icon: Plus,
          label: 'New Dish',
          color: 'from-orange-500 to-amber-600',
          description: 'Add new menu item'
        },
        {
          icon: Table2,
          label: 'Add Table',
          color: 'from-blue-500 to-blue-600',
          description: 'Register new table'
        },
        {
          icon: ChefHat,
          label: 'Create Recipe',
          color: 'from-green-500 to-green-600',
          description: 'Design new recipe'
        },
        {
          icon: ClipboardList,
          label: 'View Reports',
          color: 'from-purple-500 to-purple-600',
          description: 'Analytics dashboard'
        }
      ];
    } else if (user?.role === 'Waiter') {
      return [
        {
          icon: Plus,
          label: 'New Order',
          color: 'from-orange-500 to-amber-600',
          description: 'Take customer order'
        },
        {
          icon: Table2,
          label: 'Check Tables',
          color: 'from-blue-500 to-blue-600',
          description: 'View table status'
        },
        {
          icon: ClipboardList,
          label: 'Order Queue',
          color: 'from-green-500 to-green-600',
          description: 'Manage pending orders'
        },
        {
          icon: UserPlus,
          label: 'Seat Guests',
          color: 'from-purple-500 to-purple-600',
          description: 'Assign table to guests'
        }
      ];
    }
    return [];
  };

  const actions = getActionsForRole();

  if (actions.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
      
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            className="p-4 rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all text-left group"
          >
            <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
              <action.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900 text-sm mb-1">{action.label}</h3>
            <p className="text-xs text-gray-600">{action.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;