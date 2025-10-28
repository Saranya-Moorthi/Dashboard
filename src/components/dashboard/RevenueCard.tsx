import React from 'react';
import { DollarSign, TrendingUp, Calendar } from 'lucide-react';

const RevenueCard: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl shadow-lg p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
          <DollarSign className="w-7 h-7 text-white" />
        </div>
        <TrendingUp className="w-6 h-6 text-white/80" />
      </div>
      
      <div>
        <p className="text-white/80 text-sm font-semibold mb-1">MONTHLY REVENUE</p>
        <p className="text-3xl font-bold text-white mb-3">$87,430</p>
        <div className="flex items-center space-x-2">
          <span className="bg-white/20 px-3 py-1 rounded-lg text-sm font-semibold backdrop-blur-sm">+15.2%</span>
          <span className="text-white/80 text-sm">vs last month</span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/20">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span className="text-white/80">This Week</span>
          </div>
          <span className="font-semibold text-white">$21,850</span>
        </div>
      </div>
    </div>
  );
};

export default RevenueCard;