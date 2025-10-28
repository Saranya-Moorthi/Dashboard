import React from 'react';
import { Clock, Eye, CheckCircle } from 'lucide-react';
import { getRecentOrders } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

const RecentOrders: React.FC = () => {
  const orders = getRecentOrders();
  const { user } = useAuth();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Preparing':
        return 'bg-blue-100 text-blue-800';
      case 'Ready':
        return 'bg-green-100 text-green-800';
      case 'Served':
        return 'bg-purple-100 text-purple-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
          <Clock className="w-6 h-6 text-orange-600" />
          <span>Recent Orders</span>
        </h2>
        <button className="text-orange-600 hover:text-orange-700 text-sm font-semibold">
          View all orders
        </button>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="border border-gray-200 rounded-xl p-4 hover:border-orange-300 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">T{order.tableNumber}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Table {order.tableNumber}</h3>
                  <p className="text-sm text-gray-600">{order.orderTime}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">${order.totalAmount.toFixed(2)}</p>
                <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {order.dishes.map((dish, index) => (
                <div key={index} className="flex items-center justify-between bg-orange-50 p-3 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center text-xs font-bold text-orange-800">
                      {dish.quantity}
                    </span>
                    <span className="text-sm font-medium text-gray-800">{dish.dishName}</span>
                  </div>
                  <span className="text-sm font-semibold text-orange-600">${dish.price.toFixed(2)}</span>
                </div>
              ))}
            </div>

            {(user?.role === 'Admin' || user?.role === 'Waiter') && (
              <div className="flex space-x-2 mt-4 pt-3 border-t border-gray-200">
                <button className="flex-1 bg-orange-50 text-orange-600 py-2 px-3 rounded-lg font-medium hover:bg-orange-100 transition-colors flex items-center justify-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>View Details</span>
                </button>
                {user?.role === 'Admin' && (
                  <button className="flex-1 bg-green-50 text-green-600 py-2 px-3 rounded-lg font-medium hover:bg-green-100 transition-colors flex items-center justify-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Mark Complete</span>
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentOrders;