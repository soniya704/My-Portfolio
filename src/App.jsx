import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import { Home } from './Pages/Home'
import { Navbar } from './Components/Navbar'
import { Footer } from './Components/Footer'


function App() {
  
  return (
    <>
      <div>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />}/>
        </Routes>
        <Footer />
        
      </div>
     
    </>
  )
}

export default App
