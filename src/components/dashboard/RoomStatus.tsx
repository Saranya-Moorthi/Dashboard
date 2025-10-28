import React from 'react';
import { getRoomStatus } from '../../data/mockData';

const RoomStatus: React.FC = () => {
  const roomStatus = getRoomStatus();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Room Status</h2>
      
      <div className="space-y-4">
        {roomStatus.map((status, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div 
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: status.color }}
              ></div>
              <span className="text-gray-700 font-medium">{status.label}</span>
            </div>
            <span className="text-xl font-bold text-gray-900">{status.count}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Occupancy Rate</span>
          <span className="font-semibold text-orange-600">78.5%</span>
        </div>
        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
          <div className="bg-gradient-to-r from-orange-500 to-amber-600 h-2 rounded-full" style={{ width: '78.5%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default RoomStatus;