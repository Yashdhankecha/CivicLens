import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Roads from './pages/Roads';
import RoadDetail from './pages/RoadDetail';
import Login from './pages/Login';
import Register from './pages/Register';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  // In a real implementation, you would check authentication and roles here
  // For now, we'll just return the children
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/roads" element={<Roads />} />
              <Route path="/roads/:id" element={<RoadDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected Routes - In a real app, you would wrap these with authentication checks */}
              <Route 
                path="/contractor" 
                element={
                  <ProtectedRoute allowedRoles={['contractor', 'admin']}>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                      <h1 className="text-3xl font-bold text-gray-900">Contractor Dashboard</h1>
                      <p className="mt-2 text-gray-600">This is a placeholder for the contractor dashboard.</p>
                    </div>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                      <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                      <p className="mt-2 text-gray-600">This is a placeholder for the admin dashboard.</p>
                    </div>
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;