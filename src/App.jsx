import React from 'react'
import Home from './pages/home/Home.jsx'
import { BrowserRouter,Route,Routes } from 'react-router-dom'   
import Login from './pages/login/Login.jsx'
import New from './pages/new/New.jsx'
import Sidebar from './components/sidebar/Sidebar.jsx'
import Single from './pages/single/Single.jsx'
import List from './pages/list/List.jsx'

const App = () => {
  return (
   <>
   <BrowserRouter>
   <Routes>


    <Route path='/'>
<Route index element={<Home/>}/>
<Route path='login' element={<Login/>}/>

<Route path='users'>    

    <Route index element={<List/>}/>
    <Route path=':userId' element={<Single/>}/>
    <Route path='new' element={<New/>}/>
</Route>

<Route path='products'>    

    <Route index element={<List/>}/>
    <Route path=':productId' element={<Single/>}/>
    <Route path='new' element={<New/>}/>
</Route>

</Route>

   </Routes>
   </BrowserRouter> 
   </>
  )
}

export default App