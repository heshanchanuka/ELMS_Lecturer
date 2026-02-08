import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Side - Logo & Search */}
          <div className="flex items-center gap-6 flex-1">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-indigo-600 font-bold text-xl shadow-md">
                L
              </div>
              <span className="text-white font-semibold text-lg hidden sm:block">
                LearnHub
              </span>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md w-full">
              <input
                type="text"
                placeholder="Search courses, students..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/30 transition-all duration-300"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70">
                🔍
              </span>
            </div>
          </div>

          {/* Right Side - Items */}
          <div className="flex items-center gap-2">
            
            {/* Notifications */}
            <div className="relative group">
              <button className="p-2 rounded-lg hover:bg-white/20 transition-all duration-300 relative">
                <span className="text-2xl">🔔</span>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-indigo-600">
                  1
                </div>
              </button>
              {/* Tooltip */}
              <span className="absolute top-full mt-2 right-0 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Notifications
              </span>
            </div>

            {/* Language */}
            <div className="relative group">
              <button className="p-2 rounded-lg hover:bg-white/20 transition-all duration-300 flex items-center gap-1">
                <span className="text-2xl">🌐</span>
                <span className="text-white text-sm hidden md:block">EN</span>
              </button>
              <span className="absolute top-full mt-2 right-0 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Language
              </span>
            </div>

            {/* Settings */}
            <div className="relative group">
              <button className="p-2 rounded-lg hover:bg-white/20 transition-all duration-300">
                <span className="text-2xl">⚙️</span>
              </button>
              <span className="absolute top-full mt-2 right-0 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Settings
              </span>
            </div>

            {/* Dark Mode Toggle */}
            <div className="relative group">
              <button className="p-2 rounded-lg hover:bg-white/20 transition-all duration-300">
                <span className="text-2xl">🌙</span>
              </button>
              <span className="absolute top-full mt-2 right-0 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Dark Mode
              </span>
            </div>

            {/* User Profile */}
            <div className="ml-2 relative group">
              <button className="flex items-center gap-2 p-1 pr-3 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white font-semibold shadow-md">
                  A
                </div>
                <span className="text-white text-sm font-medium hidden lg:block">
                  Admin
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar