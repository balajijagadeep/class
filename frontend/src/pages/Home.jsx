import React from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Calendar, Award, User, BookOpen, TrendingUp, Clock } from 'lucide-react';

const Home = () => {
  const { user } = useAuth();

  // Calculate overall attendance percentage
  const calculateOverallAttendance = () => {
    let totalAttended = 0;
    let totalClasses = 0;

    Object.values(user.attendance).forEach((semester) => {
      semester.forEach((subject) => {
        totalAttended += subject.attended;
        totalClasses += subject.total;
      });
    });

    return Math.round((totalAttended / totalClasses) * 100);
  };

  // Calculate overall exam percentage
  const calculateOverallExamPercentage = () => {
    const semesters = Object.values(user.examPerformance);
    const total = semesters.reduce((sum, sem) => sum + sem.percentage, 0);
    return Math.round(total / semesters.length);
  };

  // Get current semester data
  const currentSemesterKey = `semester${user.currentSemester}`;
  const currentSemesterAttendance = user.attendance[currentSemesterKey];
  const currentSemesterExam = user.examPerformance[currentSemesterKey];

  const overallAttendance = calculateOverallAttendance();
  const overallExamPercentage = calculateOverallExamPercentage();

  // Calculate current semester attendance
  const currentSemAttendance = currentSemesterAttendance
    ? Math.round(
        (currentSemesterAttendance.reduce((sum, s) => sum + s.attended, 0) /
          currentSemesterAttendance.reduce((sum, s) => sum + s.total, 0)) *
          100
      )
    : 0;

  const statsCards = [
    {
      title: 'Overall Attendance',
      value: `${overallAttendance}%`,
      icon: Calendar,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700',
      progress: overallAttendance,
    },
    {
      title: 'Overall Performance',
      value: `${overallExamPercentage}%`,
      icon: Award,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-700',
      progress: overallExamPercentage,
    },
    {
      title: 'Current Semester',
      value: `Semester ${user.currentSemester}`,
      icon: BookOpen,
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      progress: null,
    },
    {
      title: 'Academic Year',
      value: user.year,
      icon: Clock,
      color: 'from-purple-500 to-pink-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      progress: null,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            Welcome back, {user.name.split(' ')[0]}!
          </h1>
          <p className="text-gray-600">
            Here's your academic overview for {user.department}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </CardTitle>
                    <div className={`${stat.bgColor} p-2 rounded-lg`}>
                      <Icon className={`h-5 w-5 ${stat.textColor}`} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                    {stat.progress !== null && (
                      <Progress value={stat.progress} className="h-2" />
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Current Semester Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Current Semester Attendance */}
          <Card className="border-0 shadow-lg animate-slide-up" style={{ animationDelay: '400ms' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-emerald-600" />
                <span>Semester {user.currentSemester} Attendance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-600">Overall</span>
                  <span className="text-2xl font-bold text-emerald-600">{currentSemAttendance}%</span>
                </div>
                <Progress value={currentSemAttendance} className="h-3 mb-4" />
                <div className="space-y-3">
                  {currentSemesterAttendance?.slice(0, 3).map((subject, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 font-medium">{subject.subject}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-500">
                          {subject.attended}/{subject.total}
                        </span>
                        <span
                          className={`font-semibold ${
                            subject.percentage >= 85
                              ? 'text-emerald-600'
                              : subject.percentage >= 75
                              ? 'text-amber-600'
                              : 'text-red-600'
                          }`}
                        >
                          {subject.percentage}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Current Semester Exam Performance */}
          <Card className="border-0 shadow-lg animate-slide-up" style={{ animationDelay: '500ms' }}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-amber-600" />
                <span>Semester {user.currentSemester} Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-600">Exam Percentage</span>
                  <span className="text-2xl font-bold text-amber-600">
                    {currentSemesterExam?.percentage}%
                  </span>
                </div>
                <Progress value={currentSemesterExam?.percentage || 0} className="h-3 mb-4" />
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-4 border border-amber-100">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-amber-600" />
                    <span className="font-semibold text-gray-800">Performance Insights</span>
                  </div>
                  <p className="text-sm text-gray-700">
                    {currentSemesterExam?.percentage >= 90
                      ? 'Outstanding performance! Keep up the excellent work.'
                      : currentSemesterExam?.percentage >= 75
                      ? 'Good performance! There is room for improvement.'
                      : 'Need improvement. Consider focusing more on studies.'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Links */}
        <Card className="border-0 shadow-lg animate-slide-up" style={{ animationDelay: '600ms' }}>
          <CardHeader>
            <CardTitle>Quick Access</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href="/attendance"
                className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-lg hover:shadow-md transition-all duration-200 group"
              >
                <Calendar className="h-8 w-8 text-emerald-600 mb-2 group-hover:scale-110 transition-transform duration-200" />
                <h3 className="font-semibold text-gray-800">View Attendance</h3>
                <p className="text-xs text-gray-600 mt-1">Check semester-wise attendance</p>
              </a>
              <a
                href="/exams"
                className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-lg hover:shadow-md transition-all duration-200 group"
              >
                <Award className="h-8 w-8 text-amber-600 mb-2 group-hover:scale-110 transition-transform duration-200" />
                <h3 className="font-semibold text-gray-800">Exam Results</h3>
                <p className="text-xs text-gray-600 mt-1">View semester-wise performance</p>
              </a>
              <a
                href="/profile"
                className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-lg hover:shadow-md transition-all duration-200 group"
              >
                <User className="h-8 w-8 text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-200" />
                <h3 className="font-semibold text-gray-800">My Profile</h3>
                <p className="text-xs text-gray-600 mt-1">View personal information</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Home;