import React, { useState, useEffect } from 'react'
import Sidebar from '../../components/sidebar/Sidebar'
import Navbar from '../../components/navbar/navbar.jsx'
import Widget from '../../components/widget.jsx'
import Table from '../../components/table/table.jsx'
import { DashboardService } from '../../services/api'

const Home = () => {
  // State for dashboard stats
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeLabSessions: 0,
    pendingAssessments: 0,
    equipmentItems: 0
  });


  // Fetch dashboard stats on component mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // This will call API when connected to Spring Boot
        const data = await DashboardService.getStats();
        setStats(data);
      } catch {
        console.error('Error fetching dashboard stats');
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Navbar at the top - full width */}
      <Navbar />
      
      {/* Main content area with sidebar and content */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
          <Sidebar />
        </div>
        
        {/* Main content area */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* Page Header */}
          <div className="mb-8">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-1">Overview</p>
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          </div>

          {/* Widgets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Widget type="students" count={stats.totalStudents} />
            <Widget type="sessions" count={stats.activeLabSessions} />
            <Widget type="assessments" count={stats.pendingAssessments} />
            <Widget type="equipment" count={stats.equipmentItems} />
          </div>

          {/* Recent Lab Sessions Table */}
          <Table />

          {/* Quick Actions Section */}
          <div className="mt-8">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-4">Quick Actions</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Quick Action Card 1 */}
              <div className="bg-white border border-gray-200 rounded-lg p-5 hover:border-gray-300 transition-colors cursor-pointer group">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900 group-hover:text-gray-700">Schedule Session</h4>
                    <p className="text-sm text-gray-500 mt-1">Create a new lab session</p>
                  </div>
                  <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Quick Action Card 2 */}
              <div className="bg-white border border-gray-200 rounded-lg p-5 hover:border-gray-300 transition-colors cursor-pointer group">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900 group-hover:text-gray-700">Upload Materials</h4>
                    <p className="text-sm text-gray-500 mt-1">Add lab resources & PDFs</p>
                  </div>
                  <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Quick Action Card 3 */}
              <div className="bg-white border border-gray-200 rounded-lg p-5 hover:border-gray-300 transition-colors cursor-pointer group">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900 group-hover:text-gray-700">Mark Attendance</h4>
                    <p className="text-sm text-gray-500 mt-1">Track student attendance</p>
                  </div>
                  <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home