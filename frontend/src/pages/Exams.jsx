import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Award, TrendingUp, Target, BarChart3 } from 'lucide-react';

const Exams = () => {
  const { user } = useAuth();
  const [selectedSemester, setSelectedSemester] = useState('semester8');

  // Calculate overall exam percentage
  const calculateOverallPercentage = () => {
    const semesters = Object.values(user.examPerformance);
    const total = semesters.reduce((sum, sem) => sum + sem.percentage, 0);
    return Math.round(total / semesters.length);
  };

  const overallPercentage = calculateOverallPercentage();

  // Get grade based on percentage
  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A+', color: 'text-emerald-600', bg: 'bg-emerald-50' };
    if (percentage >= 80) return { grade: 'A', color: 'text-blue-600', bg: 'bg-blue-50' };
    if (percentage >= 70) return { grade: 'B+', color: 'text-indigo-600', bg: 'bg-indigo-50' };
    if (percentage >= 60) return { grade: 'B', color: 'text-amber-600', bg: 'bg-amber-50' };
    if (percentage >= 50) return { grade: 'C', color: 'text-orange-600', bg: 'bg-orange-50' };
    return { grade: 'D', color: 'text-red-600', bg: 'bg-red-50' };
  };

  const overallGrade = getGrade(overallPercentage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-amber-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 rounded-xl">
              <Award className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Exam Performance</h1>
          </div>
          <p className="text-gray-600 ml-1">View your semester-wise exam results and grades</p>
        </div>

        {/* Overall Performance Summary */}
        <Card className="border-0 shadow-lg mb-8 animate-slide-up">
          <CardHeader>
            <CardTitle>Overall Academic Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`${overallGrade.bg} rounded-lg p-6 border ${overallGrade.color.replace('text', 'border')}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Overall Percentage</span>
                  <Award className={`h-5 w-5 ${overallGrade.color}`} />
                </div>
                <p className={`text-4xl font-bold ${overallGrade.color} mb-2`}>{overallPercentage}%</p>
                <Progress value={overallPercentage} className="h-2 mb-2" />
                <p className={`text-xs font-medium ${overallGrade.color}`}>Grade: {overallGrade.grade}</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
                <span className="text-sm font-medium text-gray-700 block mb-2">Total Semesters</span>
                <p className="text-4xl font-bold text-blue-600 mb-2">
                  {user.currentSemester}
                </p>
                <p className="text-xs text-gray-600">semesters completed</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-100">
                <span className="text-sm font-medium text-gray-700 block mb-2">Best Performance</span>
                <p className="text-4xl font-bold text-purple-600 mb-2">
                  {Math.max(...Object.values(user.examPerformance).map(s => s.percentage))}%
                </p>
                <p className="text-xs text-gray-600">highest semester score</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Semester Performance Chart */}
        <Card className="border-0 shadow-lg mb-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-amber-600" />
              <span>Performance Trend</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(user.examPerformance).map(([semKey, semData], idx) => {
                const semNumber = semKey.replace('semester', '');
                const grade = getGrade(semData.percentage);
                return (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-gray-800 w-24">Semester {semNumber}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${grade.bg} ${grade.color}`}>
                          Grade: {grade.grade}
                        </span>
                      </div>
                      <span className={`font-bold text-lg ${grade.color}`}>{semData.percentage}%</span>
                    </div>
                    <Progress value={semData.percentage} className="h-3" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Semester-wise Detailed View */}
        <Card className="border-0 shadow-lg animate-slide-up" style={{ animationDelay: '400ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-amber-600" />
              <span>Detailed Semester Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedSemester} onValueChange={setSelectedSemester} className="w-full">
              <TabsList className="grid grid-cols-4 lg:grid-cols-8 mb-6 h-auto">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => {
                  const semKey = `semester${sem}`;
                  const semData = user.examPerformance[semKey];
                  const grade = getGrade(semData?.percentage || 0);
                  return (
                    <TabsTrigger
                      key={sem}
                      value={semKey}
                      className="flex flex-col items-center py-3 data-[state=active]:bg-amber-50 data-[state=active]:text-amber-700"
                    >
                      <span className="font-semibold">Sem {sem}</span>
                      <span className="text-xs mt-1">{semData?.percentage || 0}%</span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>

              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => {
                const semKey = `semester${sem}`;
                const semData = user.examPerformance[semKey];
                const grade = getGrade(semData?.percentage || 0);
                return (
                  <TabsContent key={sem} value={semKey} className="space-y-4">
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-6 border border-amber-100">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800 mb-2">Semester {sem}</h3>
                          <p className="text-sm text-gray-600">Examination Results</p>
                        </div>
                        <div className="flex flex-col md:items-end space-y-2">
                          <div className={`px-4 py-2 rounded-lg ${grade.bg} border ${grade.color.replace('text', 'border')}`}>
                            <p className="text-xs text-gray-600 mb-1">Overall Percentage</p>
                            <p className={`text-3xl font-bold ${grade.color}`}>{semData?.percentage || 0}%</p>
                          </div>
                          <div className={`px-4 py-2 rounded-lg ${grade.bg}`}>
                            <p className={`text-sm font-semibold ${grade.color}`}>Grade: {grade.grade}</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <Progress value={semData?.percentage || 0} className="h-3" />
                      </div>
                    </div>

                    {/* Performance Insights */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <TrendingUp className="h-5 w-5 text-blue-600" />
                            <span className="font-semibold text-gray-800">Performance Status</span>
                          </div>
                          <p className="text-sm text-gray-700">
                            {semData?.percentage >= 90
                              ? 'Outstanding! You have achieved excellence in this semester.'
                              : semData?.percentage >= 75
                              ? 'Great work! Your performance is above average.'
                              : semData?.percentage >= 60
                              ? 'Good effort! There is room for improvement.'
                              : 'Need to focus more. Consider seeking additional help.'}
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-100">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <Target className="h-5 w-5 text-emerald-600" />
                            <span className="font-semibold text-gray-800">Subjects Enrolled</span>
                          </div>
                          <p className="text-3xl font-bold text-emerald-600 mb-1">
                            {semData?.subjects || 0}
                          </p>
                          <p className="text-xs text-gray-600">Total subjects in semester</p>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                );
              })}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Exams;