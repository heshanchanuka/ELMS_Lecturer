import React from 'react'
import DashboardIcon from '@mui/icons-material/Dashboard';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PeopleIcon from '@mui/icons-material/People';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';

const Sidebar = () => {
  return (
    <div className="h-full bg-gray-50 flex flex-col p-4">
      
      {/* Profile Card */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-6 mb-6 shadow-xl">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 border-4 border-white/30">
            <span className="text-white font-bold text-2xl">H</span>
          </div>
          <h2 className="font-bold text-white text-lg">Heshan</h2>
          <p className="text-blue-100 text-sm">Super Admin</p>
          <div className="mt-4 flex gap-2">
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <p className="text-xs text-white font-medium">256 Courses</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <p className="text-xs text-white font-medium">1.2k Users</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Cards */}
      <nav className="flex-1 space-y-3 overflow-y-auto">
        
        {/* Active Card */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-blue-500 p-4 cursor-pointer transform transition-all duration-300 hover:scale-105">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
              <DashboardIcon className="text-white" />
            </div>
            <div>
              <p className="font-bold text-gray-800">Dashboard</p>
              <p className="text-xs text-gray-500">Overview & Stats</p>
            </div>
          </div>
        </div>

        {/* Regular Cards */}
        <div className="bg-white rounded-2xl shadow-md p-4 cursor-pointer transform transition-all duration-300 hover:shadow-lg hover:scale-105">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <MenuBookIcon className="text-gray-600" />
            </div>
            <div>
              <p className="font-bold text-gray-800">Courses</p>
              <p className="text-xs text-gray-500">Manage content</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 cursor-pointer transform transition-all duration-300 hover:shadow-lg hover:scale-105">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <PeopleIcon className="text-gray-600" />
            </div>
            <div>
              <p className="font-bold text-gray-800">Students</p>
              <p className="text-xs text-gray-500">User management</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 cursor-pointer transform transition-all duration-300 hover:shadow-lg hover:scale-105">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <AssignmentIcon className="text-gray-600" />
            </div>
            <div>
              <p className="font-bold text-gray-800">Assignments</p>
              <p className="text-xs text-gray-500">Tasks & grades</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 cursor-pointer transform transition-all duration-300 hover:shadow-lg hover:scale-105">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <BarChartIcon className="text-gray-600" />
            </div>
            <div>
              <p className="font-bold text-gray-800">Analytics</p>
              <p className="text-xs text-gray-500">Reports & insights</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 cursor-pointer transform transition-all duration-300 hover:shadow-lg hover:scale-105">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <SettingsIcon className="text-gray-600" />
            </div>
            <div>
              <p className="font-bold text-gray-800">Settings</p>
              <p className="text-xs text-gray-500">Preferences</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Logout Button */}
      <div className="mt-4">
        <button className="w-full bg-red-50 hover:bg-red-100 text-red-600 rounded-2xl p-4 flex items-center justify-center gap-3 transition-all duration-300 font-semibold">
          <LogoutIcon />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar