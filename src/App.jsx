import React from 'react'
import Home from './pages/home/Home.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/login/Login.jsx'
import New from './pages/new/New.jsx'
import Single from './pages/single/Single.jsx'
import List from './pages/list/List.jsx'
import LabSessions from './pages/labsessions/LabSessions.jsx'
import Attendance from './pages/attendance/Attendance.jsx'
import Resources from './pages/resources/Resources.jsx'
import Profile from './pages/profile/Profile.jsx'
import { studentInputs, labSessionInputs } from './formSource.js'

 
const App = () => {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          {/* Login Route - No sidebar/navbar */}
          <Route path='/login' element={<Login />} />
          
          {/* Main Routes with Layout */}
          <Route path='/'>
            <Route index element={<Home />} />
            
            {/* Students Routes */}
            <Route path='students'>
              <Route index element={<List />} />
              <Route path=':studentId' element={<Single />} />
              <Route path='new' element={<New inputs={studentInputs} title="Add New Student" />} />
            </Route>
            
            {/* Lab Sessions Routes */}
            <Route path='labsessions'>
              <Route index element={<LabSessions />} />
              <Route path='new' element={<New inputs={labSessionInputs} title="Create Lab Session" />} />
            </Route>
            
            {/* Attendance Route */}
            <Route path='attendance' element={<Attendance />} />
            
            {/* Resources Route */}
            <Route path='resources' element={<Resources />} />
            
            {/* Profile Route */}
            <Route path='profile' element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
 
export default App
