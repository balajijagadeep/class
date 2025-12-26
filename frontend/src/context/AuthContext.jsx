import React, { createContext, useState, useContext, useEffect } from 'react';
import studentsData from '../data/students.json';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem('collegeUser');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  // Login function
  const login = (email, rollNumber) => {
    const student = studentsData.find(
      (s) => s.email.toLowerCase() === email.toLowerCase() && s.rollNumber === rollNumber
    );

    if (student) {
      setUser(student);
      setIsAuthenticated(true);
      localStorage.setItem('collegeUser', JSON.stringify(student));
      return { success: true };
    }
    return { success: false, message: 'Invalid email or roll number' };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('collegeUser');
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};