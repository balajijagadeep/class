import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { GraduationCap, Mail, Hash, ArrowRight, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [rollError, setRollError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home');
    }
  }, [isAuthenticated, navigate]);

  // Email validation
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Roll number validation
  const validateRollNumber = (rollNumber) => {
    return rollNumber.trim().length >= 5;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setEmailError('');
    setRollError('');

    // Validate email
    if (!email) {
      setEmailError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    // Validate roll number
    if (!rollNumber) {
      setRollError('Roll number is required');
      return;
    }
    if (!validateRollNumber(rollNumber)) {
      setRollError('Roll number must be at least 5 characters');
      return;
    }

    setIsLoading(true);

    // Simulate loading delay
    setTimeout(() => {
      const result = login(email, rollNumber);
      setIsLoading(false);

      if (result.success) {
        navigate('/home');
      } else {
        setError(result.message);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-4 shadow-lg transform hover:scale-105 transition-transform duration-200">
            <GraduationCap className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">CollegeHub</h1>
          <p className="text-gray-600">Student Management Portal</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-xl border-0 backdrop-blur-sm bg-white/90 animate-slide-up">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-bold text-center">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Sign in to access your student dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Student Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@college.edu"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError('');
                      setError('');
                    }}
                    className={`pl-10 h-11 transition-all duration-200 ${
                      emailError ? 'border-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-blue-500'
                    }`}
                  />
                </div>
                {emailError && (
                  <p className="text-xs text-red-500 flex items-center gap-1 animate-fade-in">
                    <AlertCircle className="h-3 w-3" />
                    {emailError}
                  </p>
                )}
              </div>

              {/* Roll Number Input */}
              <div className="space-y-2">
                <Label htmlFor="rollNumber" className="text-sm font-medium text-gray-700">
                  Roll Number
                </Label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="rollNumber"
                    type="text"
                    placeholder="CS2021001"
                    value={rollNumber}
                    onChange={(e) => {
                      setRollNumber(e.target.value);
                      setRollError('');
                      setError('');
                    }}
                    className={`pl-10 h-11 transition-all duration-200 ${
                      rollError ? 'border-red-500 focus-visible:ring-red-500' : 'focus-visible:ring-blue-500'
                    }`}
                  />
                </div>
                {rollError && (
                  <p className="text-xs text-red-500 flex items-center gap-1 animate-fade-in">
                    <AlertCircle className="h-3 w-3" />
                    {rollError}
                  </p>
                )}
              </div>

              {/* Error Alert */}
              {error && (
                <Alert variant="destructive" className="animate-shake">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Signing in...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <span>Sign In</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </Button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-xs font-semibold text-blue-900 mb-2">Demo Credentials:</p>
              <div className="space-y-1 text-xs text-blue-800">
                <p><strong>Email:</strong> rahul.sharma@college.edu</p>
                <p><strong>Roll:</strong> CS2021001</p>
                <p className="mt-2"><strong>Or:</strong> priya.patel@college.edu / CS2021002</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Need help? Contact admin@college.edu
        </p>
      </div>
    </div>
  );
};

export default Login;