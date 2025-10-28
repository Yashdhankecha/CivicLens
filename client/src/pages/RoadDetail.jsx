import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import RatingStars from '../components/RatingStars';
import { getRoadById, getReportsByReference, createRoadReport } from '../services/api';

const RoadDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [road, setRoad] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reportForm, setReportForm] = useState({
    rating: 5,
    description: '',
    userName: user ? user.name : '',
    userEmail: user ? user.email : ''
  });
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState(null);
  const [reportSuccess, setReportSuccess] = useState(false);

  useEffect(() => {
    const fetchRoadAndReports = async () => {
      try {
        // Fetch road details
        const roadResponse = await getRoadById(id);
        setRoad(roadResponse.data);
        
        // Fetch reports for this road
        const reportsResponse = await getReportsByReference('road', id);
        setReports(reportsResponse.data);
        
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch project details');
        setLoading(false);
      }
    };

    fetchRoadAndReports();
  }, [id]);

  useEffect(() => {
    if (user) {
      setReportForm(prev => ({
        ...prev,
        userName: user.name,
        userEmail: user.email
      }));
    }
  }, [user]);

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    setReportLoading(true);
    setReportError(null);
    
    try {
      const reportData = {
        ...reportForm,
        userName: reportForm.userName || (user ? user.name : ''),
        userEmail: reportForm.userEmail || (user ? user.email : '')
      };
      
      await createRoadReport(id, reportData);
      
      // Refresh reports
      const reportsResponse = await getReportsByReference('road', id);
      setReports(reportsResponse.data);
      
      // Reset form and hide
      setReportForm({
        rating: 5,
        description: '',
        userName: user ? user.name : '',
        userEmail: user ? user.email : ''
      });
      setShowReportForm(false);
      setReportSuccess(true);
      setTimeout(() => setReportSuccess(false), 3000);
    } catch (err) {
      setReportError(err.response?.data?.message || 'Failed to submit report');
    } finally {
      setReportLoading(false);
    }
  };

  const handleReportChange = (e) => {
    const { name, value } = e.target;
    setReportForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error! </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <div className="mb-6">
        <Link to="/roads" className="text-blue-600 hover:text-blue-800 flex items-center">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Back to Projects
        </Link>
      </div>

      {/* Project Header */}
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{road.name}</h1>
              <div className="flex items-center space-x-4">
                <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800 capitalize">
                  {road.type}
                </span>
                <span className={`px-3 py-1 text-sm rounded-full ${
                  road.status === 'completed' ? 'bg-green-100 text-green-800' :
                  road.status === 'ongoing' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {road.status}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{road.averageRating.toFixed(1)}</div>
              <RatingStars rating={road.averageRating} />
              <div className="text-sm text-gray-500 mt-1">{road.totalReports} reports</div>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Location</h3>
              <p className="text-lg font-medium text-gray-900">{road.city}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Contractor</h3>
              <p className="text-lg font-medium text-gray-900">
                {road.contractor ? road.contractor.name : 'Not assigned'}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Funding Source</h3>
              <p className="text-lg font-medium text-gray-900">{road.fundingSource}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Project Details */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow mb-8">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Project Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Total Cost</h3>
                  <p className="text-lg font-medium text-gray-900">{formatCurrency(road.totalCost)}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Progress</h3>
                  <div className="mt-1">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{road.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${road.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Start Date</h3>
                  <p className="text-lg font-medium text-gray-900">{formatDate(road.startDate)}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">End Date</h3>
                  <p className="text-lg font-medium text-gray-900">
                    {road.endDate ? formatDate(road.endDate) : 'TBD'}
                  </p>
                </div>
              </div>
              
              {road.documents && road.documents.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Documents</h3>
                  <div className="flex flex-wrap gap-2">
                    {road.documents.map((doc, index) => (
                      <a 
                        key={index}
                        href={doc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-full text-sm text-gray-700 bg-white hover:bg-gray-50"
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                        </svg>
                        Document {index + 1}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Report Section */}
        <div>
          <div className="bg-white rounded-lg shadow sticky top-8">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Report an Issue</h2>
              
              {reportSuccess && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                  Report submitted successfully!
                </div>
              )}
              
              {isAuthenticated() ? (
                <>
                  {!showReportForm ? (
                    <button
                      onClick={() => setShowReportForm(true)}
                      className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                    >
                      Submit a Report
                    </button>
                  ) : (
                    <form onSubmit={handleReportSubmit}>
                      {reportError && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                          {reportError}
                        </div>
                      )}
                      
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Rating
                        </label>
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setReportForm(prev => ({ ...prev, rating: star }))}
                              className="text-2xl focus:outline-none"
                            >
                              {star <= reportForm.rating ? (
                                <span className="text-yellow-400">★</span>
                              ) : (
                                <span className="text-gray-300">☆</span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          id="description"
                          name="description"
                          rows="4"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          value={reportForm.description}
                          onChange={handleReportChange}
                          required
                        ></textarea>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button
                          type="button"
                          onClick={() => setShowReportForm(false)}
                          className="flex-1 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={reportLoading}
                          className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:opacity-50"
                        >
                          {reportLoading ? 'Submitting...' : 'Submit Report'}
                        </button>
                      </div>
                    </form>
                  )}
                </>
              ) : (
                <div className="text-center">
                  <p className="text-gray-600 mb-4">You need to be logged in to submit a report.</p>
                  <Link
                    to="/login"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                  >
                    Login to Report
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Reports Section */}
      <div className="mt-8 bg-white rounded-lg shadow">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Reports ({reports.length})</h2>
          </div>
          
          {reports.length > 0 ? (
            <div className="space-y-6">
              {reports.map((report) => (
                <div key={report._id} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900">{report.userName}</h3>
                      <p className="text-sm text-gray-500">{new Date(report.createdAt).toLocaleDateString()}</p>
                    </div>
                    <RatingStars rating={report.rating} />
                  </div>
                  <p className="mt-2 text-gray-700">{report.description}</p>
                  {report.photo && (
                    <div className="mt-3">
                      <img 
                        src={report.photo} 
                        alt="Report" 
                        className="w-32 h-32 object-cover rounded-md"
                      />
                    </div>
                  )}
                  <div className="mt-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      report.status === 'verified' ? 'bg-green-100 text-green-800' :
                      report.status === 'resolved' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {report.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No reports yet. Be the first to submit a report!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoadDetail;