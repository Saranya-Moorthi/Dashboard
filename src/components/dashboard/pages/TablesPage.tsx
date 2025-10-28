import React, { useState } from 'react';
import { Plus, Table2, Users, Clock, MapPin } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { getTables } from '../../../data/mockData';

const TablesPage: React.FC = () => {
  const { user } = useAuth();
  const [tables, setTables] = useState(getTables());
  const [showAddModal, setShowAddModal] = useState(false);

  const canEdit = user?.role === 'Admin';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Occupied':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Reserved':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Maintenance':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Available':
        return '✅';
      case 'Occupied':
        return '🔴';
      case 'Reserved':
        return '📅';
      case 'Maintenance':
        return '🔧';
      default:
        return '❓';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Table Management</h1>
            <p className="text-gray-600">Monitor table availability and reservations</p>
          </div>
          {canEdit && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-gradient-to-r from-orange-500 to-amber-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Table</span>
            </button>
          )}
        </div>
      </div>

      {/* Table Status Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Available', count: tables.filter(t => t.status === 'Available').length, color: 'text-green-600', bg: 'bg-green-100' },
          { label: 'Occupied', count: tables.filter(t => t.status === 'Occupied').length, color: 'text-red-600', bg: 'bg-red-100' },
          { label: 'Reserved', count: tables.filter(t => t.status === 'Reserved').length, color: 'text-blue-600', bg: 'bg-blue-100' },
          { label: 'Maintenance', count: tables.filter(t => t.status === 'Maintenance').length, color: 'text-yellow-600', bg: 'bg-yellow-100' }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-4`}>
              <Table2 className={`w-6 h-6 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.count}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {tables.map((table) => (
          <div key={table.id} className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
                  <Table2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Table {table.tableNumber}</h3>
                  <p className="text-sm text-gray-600 flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{table.capacity} seats</span>
                  </p>
                </div>
              </div>
              <span className={`px-3 py-2 rounded-xl text-xs font-bold border-2 ${getStatusColor(table.status)}`}>
                {getStatusIcon(table.status)} {table.status}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{table.location}</span>
              </div>

              {table.reservedBy && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm font-semibold text-blue-900">Reserved by: {table.reservedBy}</p>
                  {table.reservationTime && (
                    <p className="text-xs text-blue-700 flex items-center space-x-1 mt-1">
                      <Clock className="w-3 h-3" />
                      <span>{table.reservationTime}</span>
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-4 flex space-x-2">
              <button className="flex-1 bg-orange-50 text-orange-600 py-2 px-3 rounded-lg font-medium hover:bg-orange-100 transition-colors text-sm">
                View Details
              </button>
              {canEdit && (
                <button className="bg-blue-50 text-blue-600 py-2 px-3 rounded-lg font-medium hover:bg-blue-100 transition-colors text-sm">
                  Manage
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Table Modal */}
      {showAddModal && canEdit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Add New Table</h2>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Table Number</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="e.g., T-01"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Capacity</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="4"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                  <option>Main Dining</option>
                  <option>Private Room</option>
                  <option>Outdoor Patio</option>
                  <option>Bar Area</option>
                </select>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex space-x-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-600 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all">
                Add Table
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TablesPage;