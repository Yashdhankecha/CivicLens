import React, { createContext, useState, useEffect } from 'react';
import { login, register } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is logged in on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
    
    setLoading(false);
  }, []);

  // Login function
  const loginUser = async (userData) => {
    try {
      setError(null);
      const response = await login(userData);
      const { token, ...userDataWithoutToken } = response.data;
      
      setUser(userDataWithoutToken);
      setToken(token);
      
      // Store in localStorage
      localStorage.setItem('user', JSON.stringify(userDataWithoutToken));
      localStorage.setItem('token', token);
      
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      throw err;
    }
  };

  // Register function
  const registerUser = async (userData) => {
    try {
      setError(null);
      const response = await register(userData);
      const { token, ...userDataWithoutToken } = response.data;
      
      setUser(userDataWithoutToken);
      setToken(token);
      
      // Store in localStorage
      localStorage.setItem('user', JSON.stringify(userDataWithoutToken));
      localStorage.setItem('token', token);
      
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      throw err;
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return !!user && !!token;
  };

  // Check if user has specific role
  const hasRole = (role) => {
    return user && user.role === role;
  };

  // Check if user is admin
  const isAdmin = () => {
    return hasRole('admin');
  };

  // Check if user is contractor
  const isContractor = () => {
    return hasRole('contractor');
  };

  const value = {
    user,
    token,
    loading,
    error,
    loginUser,
    registerUser,
    logout,
    isAuthenticated,
    hasRole,
    isAdmin,
    isContractor
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;