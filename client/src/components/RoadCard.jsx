import React from 'react';
import { Link } from 'react-router-dom';

const RoadCard = ({ road }) => {
  // Calculate progress percentage
  const progressPercentage = road.progress || 0;
  
  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{road.name}</h3>
            <p className="text-sm text-gray-500 capitalize">{road.type} • {road.city}</p>
          </div>
          <span className={`px-2 py-1 text-xs rounded-full ${
            road.status === 'completed' ? 'bg-green-100 text-green-800' :
            road.status === 'ongoing' ? 'bg-yellow-100 text-yellow-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {road.status}
          </span>
        </div>
        
        {road.contractor && (
          <div className="mt-2 text-sm text-gray-600">
            Contractor: {road.contractor.name}
          </div>
        )}
        
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-gray-500">Cost</p>
            <p className="font-medium">{formatCurrency(road.totalCost)}</p>
          </div>
          <div>
            <p className="text-gray-500">Reports</p>
            <p className="font-medium">{road.totalReports}</p>
          </div>
          <div>
            <p className="text-gray-500">Start Date</p>
            <p className="font-medium">{formatDate(road.startDate)}</p>
          </div>
          <div>
            <p className="text-gray-500">End Date</p>
            <p className="font-medium">{road.endDate ? formatDate(road.endDate) : 'TBD'}</p>
          </div>
        </div>
        
        <div className="mt-6">
          <Link 
            to={`/roads/${road._id}`}
            className="w-full inline-flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoadCard;