import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import RoadCard from '../components/RoadCard';
import RatingStars from '../components/RatingStars';
import { getRoads } from '../services/api';

const Home = () => {
  const [roads, setRoads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRoads = async () => {
      try {
        const response = await getRoads();
        setRoads(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch projects');
        setLoading(false);
      }
    };

    fetchRoads();
  }, []);

  // Get stats
  const totalProjects = roads.length;
  const completedProjects = roads.filter(road => road.status === 'completed').length;
  const ongoingProjects = roads.filter(road => road.status === 'ongoing').length;
  const plannedProjects = roads.filter(road => road.status === 'planned').length;

  // Get top rated projects
  const topRatedProjects = [...roads]
    .sort((a, b) => b.averageRating - a.averageRating)
    .slice(0, 3);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Error! </strong>
        <span className="block sm:inline">{error}</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-xl p-8 text-white mb-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">Infrastructure Transparency</h1>
          <p className="text-xl mb-6">
            Track and monitor public infrastructure projects in your city. Report issues, 
            view progress, and hold contractors accountable.
          </p>
          <div className="flex space-x-4">
            <Link 
              to="/roads" 
              className="px-6 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              View All Projects
            </Link>
            <Link 
              to="/login" 
              className="px-6 py-3 bg-transparent border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              Report an Issue
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-3xl font-bold text-blue-600">{totalProjects}</div>
          <div className="text-gray-600">Total Projects</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-3xl font-bold text-green-600">{completedProjects}</div>
          <div className="text-gray-600">Completed</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-3xl font-bold text-yellow-600">{ongoingProjects}</div>
          <div className="text-gray-600">Ongoing</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-3xl font-bold text-blue-400">{plannedProjects}</div>
          <div className="text-gray-600">Planned</div>
        </div>
      </div>

      {/* Top Rated Projects */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Rated Projects</h2>
        {topRatedProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topRatedProjects.map((road) => (
              <div key={road._id} className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{road.name}</h3>
                <div className="flex items-center mb-2">
                  <RatingStars rating={road.averageRating} />
                  <span className="ml-2 text-sm text-gray-600">({road.totalReports} reports)</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">{road.city}</p>
                <Link 
                  to={`/roads/${road._id}`} 
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No projects available yet.</p>
        )}
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recent Projects</h2>
          <Link to="/roads" className="text-blue-600 hover:text-blue-800 font-medium">
            View All Projects →
          </Link>
        </div>
        {roads.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roads.slice(0, 6).map((road) => (
              <RoadCard key={road._id} road={road} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No projects available yet.</p>
        )}
      </div>
    </div>
  );
};

export default Home;