import React from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { User, Mail, Hash, BookOpen, Calendar, Phone, Award, GraduationCap } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  const profileFields = [
    {
      label: 'Full Name',
      value: user.name,
      icon: User,
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
    },
    {
      label: 'Email Address',
      value: user.email,
      icon: Mail,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700',
    },
    {
      label: 'Roll Number',
      value: user.rollNumber,
      icon: Hash,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-700',
    },
    {
      label: 'Department',
      value: user.department,
      icon: BookOpen,
      color: 'from-purple-500 to-pink-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
    },
    {
      label: 'Academic Year',
      value: user.year,
      icon: Calendar,
      color: 'from-rose-500 to-red-600',
      bgColor: 'bg-rose-50',
      textColor: 'text-rose-700',
    },
    {
      label: 'Current Semester',
      value: `Semester ${user.currentSemester}`,
      icon: Award,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-50',
      textColor: 'text-cyan-700',
    },
    {
      label: 'Phone Number',
      value: user.phone,
      icon: Phone,
      color: 'from-indigo-500 to-purple-600',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-700',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl">
              <User className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">My Profile</h1>
          </div>
          <p className="text-gray-600 ml-1">View your personal and academic information</p>
        </div>

        {/* Profile Card with Photo */}
        <Card className="border-0 shadow-lg mb-8 overflow-hidden animate-slide-up">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-32"></div>
          <CardContent className="relative pt-0 pb-8">
            <div className="flex flex-col items-center -mt-16 mb-6">
              <div className="bg-white rounded-full p-2 shadow-xl mb-4">
                <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">
                    {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </span>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
              <p className="text-gray-600">{user.rollNumber}</p>
              <div className="flex items-center space-x-2 mt-2 px-4 py-1.5 bg-blue-50 rounded-full border border-blue-200">
                <GraduationCap className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">{user.department}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="border-0 shadow-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profileFields.map((field, index) => {
                const Icon = field.icon;
                return (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-5 border border-gray-200 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`${field.bgColor} p-3 rounded-lg`}>
                        <Icon className={`h-5 w-5 ${field.textColor}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                          {field.label}
                        </p>
                        <p className="text-base font-semibold text-gray-800 break-words">
                          {field.value}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Academic Summary */}
        <Card className="border-0 shadow-lg mt-8 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <CardHeader>
            <CardTitle>Academic Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-6 border border-emerald-100 text-center">
                <Award className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">Overall Performance</p>
                <p className="text-3xl font-bold text-emerald-600">
                  {Math.round(
                    Object.values(user.examPerformance).reduce((sum, s) => sum + s.percentage, 0) /
                      Object.values(user.examPerformance).length
                  )}%
                </p>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-6 border border-amber-100 text-center">
                <Calendar className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">Overall Attendance</p>
                <p className="text-3xl font-bold text-amber-600">
                  {(() => {
                    let totalAttended = 0;
                    let totalClasses = 0;
                    Object.values(user.attendance).forEach((sem) => {
                      sem.forEach((sub) => {
                        totalAttended += sub.attended;
                        totalClasses += sub.total;
                      });
                    });
                    return Math.round((totalAttended / totalClasses) * 100);
                  })()}%
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100 text-center">
                <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">Semesters Completed</p>
                <p className="text-3xl font-bold text-blue-600">{user.currentSemester}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;