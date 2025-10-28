import React from 'react';
import { TrendingUp, Star } from 'lucide-react';
import { getPopularDishes } from '../../data/mockData';

const PopularDishes: React.FC = () => {
  const popularDishes = getPopularDishes();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
        <TrendingUp className="w-6 h-6 text-orange-600" />
        <span>Popular Dishes</span>
      </h2>
      
      <div className="space-y-4">
        {popularDishes.map((dish, index) => (
          <div key={dish.id} className="flex items-center space-x-4 p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center text-white font-bold">
              #{index + 1}
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{dish.name}</h3>
              <div className="flex items-center space-x-2 mt-1">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm text-gray-600">{dish.rating}</span>
                </div>
                <span className="text-gray-400">•</span>
                <span className="text-sm text-gray-600">{dish.orders} orders</span>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-bold text-orange-600">${dish.price.toFixed(2)}</p>
              <p className="text-xs text-gray-500">{dish.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularDishes;