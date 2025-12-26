import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Calendar, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const Attendance = () => {
  const { user } = useAuth();
  const [selectedSemester, setSelectedSemester] = useState('semester8');

  // Calculate overall attendance for a semester
  const calculateSemesterAttendance = (semesterData) => {
    const totalAttended = semesterData.reduce((sum, subject) => sum + subject.attended, 0);
    const totalClasses = semesterData.reduce((sum, subject) => sum + subject.total, 0);
    return Math.round((totalAttended / totalClasses) * 100);
  };

  // Get attendance status color
  const getAttendanceStatus = (percentage) => {
    if (percentage >= 85) return { color: 'text-emerald-600', bg: 'bg-emerald-50', label: 'Excellent' };
    if (percentage >= 75) return { color: 'text-amber-600', bg: 'bg-amber-50', label: 'Good' };
    return { color: 'text-red-600', bg: 'bg-red-50', label: 'Low' };
  };

  const semesterData = user.attendance[selectedSemester] || [];
  const semesterPercentage = calculateSemesterAttendance(semesterData);
  const status = getAttendanceStatus(semesterPercentage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-xl">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Attendance Records</h1>
          </div>
          <p className="text-gray-600 ml-1">Track your attendance across all semesters</p>
        </div>

        {/* Overall Attendance Summary */}
        <Card className="border-0 shadow-lg mb-8 animate-slide-up">
          <CardHeader>
            <CardTitle>Current Semester Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`${status.bg} rounded-lg p-6 border ${status.color.replace('text', 'border')}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Overall Attendance</span>
                  {semesterPercentage >= 75 ? (
                    <CheckCircle className={`h-5 w-5 ${status.color}`} />
                  ) : (
                    <AlertCircle className={`h-5 w-5 ${status.color}`} />
                  )}
                </div>
                <p className={`text-4xl font-bold ${status.color} mb-2`}>{semesterPercentage}%</p>
                <Progress value={semesterPercentage} className="h-2 mb-2" />
                <p className={`text-xs font-medium ${status.color}`}>{status.label}</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
                <span className="text-sm font-medium text-gray-700 block mb-2">Classes Attended</span>
                <p className="text-4xl font-bold text-blue-600 mb-2">
                  {semesterData.reduce((sum, s) => sum + s.attended, 0)}
                </p>
                <p className="text-xs text-gray-600">out of {semesterData.reduce((sum, s) => sum + s.total, 0)} classes</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-100">
                <span className="text-sm font-medium text-gray-700 block mb-2">Total Subjects</span>
                <p className="text-4xl font-bold text-purple-600 mb-2">{semesterData.length}</p>
                <p className="text-xs text-gray-600">in current semester</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Semester-wise Attendance */}
        <Card className="border-0 shadow-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-emerald-600" />
              <span>Semester-wise Attendance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedSemester} onValueChange={setSelectedSemester} className="w-full">
              <TabsList className="grid grid-cols-4 lg:grid-cols-8 mb-6 h-auto">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => {
                  const semKey = `semester${sem}`;
                  const semData = user.attendance[semKey];
                  const semPerc = semData ? calculateSemesterAttendance(semData) : 0;
                  return (
                    <TabsTrigger
                      key={sem}
                      value={semKey}
                      className="flex flex-col items-center py-3 data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700"
                    >
                      <span className="font-semibold">Sem {sem}</span>
                      <span className="text-xs mt-1">{semPerc}%</span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>

              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => {
                const semKey = `semester${sem}`;
                const semData = user.attendance[semKey] || [];
                return (
                  <TabsContent key={sem} value={semKey} className="space-y-4">
                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-4 border border-emerald-100 mb-4">
                      <h3 className="font-semibold text-gray-800 mb-1">Semester {sem}</h3>
                      <p className="text-sm text-gray-600">Subject-wise attendance breakdown</p>
                    </div>

                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-gray-50">
                            <TableHead className="font-semibold">Subject</TableHead>
                            <TableHead className="font-semibold text-center">Attended</TableHead>
                            <TableHead className="font-semibold text-center">Total Classes</TableHead>
                            <TableHead className="font-semibold text-center">Percentage</TableHead>
                            <TableHead className="font-semibold text-center">Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {semData.map((subject, idx) => {
                            const subStatus = getAttendanceStatus(subject.percentage);
                            return (
                              <TableRow key={idx} className="hover:bg-gray-50 transition-colors duration-150">
                                <TableCell className="font-medium text-gray-800">
                                  {subject.subject}
                                </TableCell>
                                <TableCell className="text-center text-gray-700">
                                  {subject.attended}
                                </TableCell>
                                <TableCell className="text-center text-gray-700">
                                  {subject.total}
                                </TableCell>
                                <TableCell className="text-center">
                                  <div className="flex flex-col items-center">
                                    <span className={`font-semibold ${subStatus.color}`}>
                                      {subject.percentage}%
                                    </span>
                                    <Progress value={subject.percentage} className="w-16 h-1.5 mt-1" />
                                  </div>
                                </TableCell>
                                <TableCell className="text-center">
                                  <span
                                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${subStatus.bg} ${subStatus.color}`}
                                  >
                                    {subStatus.label}
                                  </span>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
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

export default Attendance;