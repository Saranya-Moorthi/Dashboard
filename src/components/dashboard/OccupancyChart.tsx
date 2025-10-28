import React from 'react';
import { getOccupancyData } from '../../data/mockData';

const OccupancyChart: React.FC = () => {
  const data = getOccupancyData();
  const maxValue = Math.max(...data.map(d => d.occupancy));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Weekly Occupancy</h2>
        <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
          View details
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 h-64">
        {data.map((day, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="flex-1 flex items-end w-full">
              <div 
                className="w-full bg-gradient-to-t from-orange-500 to-amber-400 rounded-t-lg transition-all hover:from-orange-600 hover:to-amber-500"
                style={{ height: `${(day.occupancy / maxValue) * 100}%` }}
              ></div>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs font-medium text-gray-900">{day.occupancy}%</p>
              <p className="text-xs text-gray-500">{day.day}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OccupancyChart;