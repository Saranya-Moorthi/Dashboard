import React from 'react';
import { Table2, Users, Clock } from 'lucide-react';
import { getTables } from '../../data/mockData';

const TableStatus: React.FC = () => {
  const tables = getTables();
  const occupiedTables = tables.filter(t => t.status === 'Occupied' || t.status === 'Reserved');

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
        <Table2 className="w-6 h-6 text-orange-600" />
        <span>Table Status</span>
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {occupiedTables.map((table) => (
          <div key={table.id} className="border border-gray-200 rounded-xl p-4 hover:border-orange-300 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">T{table.tableNumber}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Table {table.tableNumber}</h3>
                  <p className="text-xs text-gray-600 flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span>{table.capacity} seats</span>
                  </p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                table.status === 'Occupied' 
                  ? 'bg-red-100 text-red-800'
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {table.status}
              </span>
            </div>

            {table.reservedBy && (
              <div className="bg-orange-50 p-3 rounded-lg">
                <p className="text-sm font-semibold text-orange-900">{table.reservedBy}</p>
                {table.reservationTime && (
                  <p className="text-xs text-orange-700 flex items-center space-x-1 mt-1">
                    <Clock className="w-3 h-3" />
                    <span>{table.reservationTime}</span>
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-4 gap-4 text-center">
          {[
            { label: 'Available', count: tables.filter(t => t.status === 'Available').length, color: 'text-green-600' },
            { label: 'Occupied', count: tables.filter(t => t.status === 'Occupied').length, color: 'text-red-600' },
            { label: 'Reserved', count: tables.filter(t => t.status === 'Reserved').length, color: 'text-blue-600' },
            { label: 'Maintenance', count: tables.filter(t => t.status === 'Maintenance').length, color: 'text-yellow-600' }
          ].map((stat, index) => (
            <div key={index}>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TableStatus;