import { Routes, Route } from 'react-router-dom'
import './App.css'
import "tailwindcss"


import  Navbar  from './components/Navbar'
import CTASection from './components/CTASection';
import  Footer  from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Pricing from './pages/Pricing'
import Contact from './pages/Contact_us'
import NotFound from './pages/PageNotFound'
import Login from './pages/Login'
import Signup from './pages/Signup'

function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#1D1E20] antialiased flex flex-col justify-between">
      <div>
        <Routes>         
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
  
      
    </div>
  )
}

export default App