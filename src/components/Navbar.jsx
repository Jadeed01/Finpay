import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Login from '../pages/Login';
import Signup from '../pages/Signup';

function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/about', label: 'About' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/contact', label: 'Contact' },
  ];
 
  return (
    <nav
      className={`sticky top-0 z-50 max-w-7xl mx-auto transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md bg-white/70 shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className={`flex items-center justify-between px-8 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
        <div className="flex items-center space-x-12">
          <Link to="/" className="logo-group flex items-center space-x-2">
            <div className="logo-icon w-6 h-6 bg-[#2A8E9E] rounded-tr-lg rounded-bl-lg"></div>
            <span className="text-2xl font-bold text-[#180D39]">Finpay</span>
          </Link>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link hover:text-[#2A8E9E] ${
                  location.pathname === link.to ? 'active' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-4">
         <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-[#180D39] transition">
            Login
         </Link>
          <Link to="/signup" className="signup-btn px-5 py-2.5 text-sm font-medium text-white bg-[#2A8E9E] rounded-full hover:bg-opacity-90 transition inline-block text-center">
          Sign Up
         </Link>
        </div>

        {/* Hamburger button, mobile only */}
        <button
          className="md:hidden text-[#180D39]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="mobile-menu md:hidden px-8 pb-6 flex flex-col space-y-4 bg-white/95 backdrop-blur-md">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium ${
                location.pathname === link.to ? 'text-[#2A8E9E] font-semibold' : 'text-gray-600'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col space-y-3 pt-3 border-t border-gray-100">
            <Link to="/login">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 text-left">
              Login
            </button>
            </Link>
            <Link to="/signup" className="px-5 py-2.5 text-sm font-medium text-white bg-[#2A8E9E] rounded-full">
            <button>
              Sign Up
            </button>
            </Link>
          
          </div>
        </div>
      )}
    </nav>
  );
}
export default Navbar