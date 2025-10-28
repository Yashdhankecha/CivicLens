import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold">InfraSight</span>
            </Link>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-500">
                  Home
                </Link>
                <Link to="/roads" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-500">
                  Projects
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              {isAuthenticated() ? (
                <>
                  <span className="text-sm mr-4">Welcome, {user.name}</span>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-500">
                      Admin Dashboard
                    </Link>
                  )}
                  {user.role === 'contractor' && (
                    <Link to="/contractor" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-500">
                      Contractor Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="ml-4 px-3 py-2 rounded-md text-sm font-medium bg-red-500 hover:bg-red-600"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-500">
                    Login
                  </Link>
                  <Link to="/register" className="ml-4 px-3 py-2 rounded-md text-sm font-medium bg-blue-700 hover:bg-blue-800">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;