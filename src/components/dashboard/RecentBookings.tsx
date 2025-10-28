import React from 'react';
import { Calendar, Eye } from 'lucide-react';
import { getRecentBookings } from '../../data/mockData';

const RecentBookings: React.FC = () => {
  const bookings = getRecentBookings();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Recent Bookings</h2>
        <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {bookings.map((booking) => (
          <div key={booking.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">{booking.guestName}</h3>
                <p className="text-sm text-gray-600">Room {booking.roomNumber} • {booking.nights} nights</p>
                <p className="text-xs text-gray-500">{booking.checkIn} - {booking.checkOut}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-gray-900">${booking.amount}</p>
              <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                booking.status === 'Confirmed' 
                  ? 'bg-green-100 text-green-800'
                  : booking.status === 'Pending'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {booking.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentBookings;