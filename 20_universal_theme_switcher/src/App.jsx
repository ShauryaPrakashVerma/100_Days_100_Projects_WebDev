import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Careers from './pages/Careers'
import Profile from './pages/Profile'

const App = () => {
  return (
    <div className='h-screen w-full bg-black'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About/>} />
        <Route path='/careers' element={<Careers/>} />
        <Route path='/profile' element={<Profile/>} />
      </Routes>
      
    </div>
  )
}

export default App