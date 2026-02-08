import React from 'react'
import Sidebar from '../../components/sidebar/Sidebar'
import Navbar from '../../components/navbar/navbar.jsx'
import Widget from '../../components/widget.jsx'
const Home = () => {
  return (
    <div className="h-screen flex flex-col">
      
      {/* Navbar at the top - full width */}
      <Navbar />
      
       <div className="widgets">

        <Widget type='user'/>
        <Widget type='order'/>
        <Widget type='earning'/>
        <Widget type='balance'/>
       </div>


      {/* Main content area with sidebar and content */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
          <Sidebar />
        </div>
        
        {/* Main content area */}
        <div className="flex-1 bg-gray-50 overflow-y-auto p-6">
          <h3 className="text-2xl font-bold text-gray-800">CONTAIN</h3>
          {/* Your main content goes here */}
        </div>
        
      </div>
      
    </div>
  )
}

export default Home