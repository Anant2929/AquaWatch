// /src/components/Navbar.js

import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaWater, FaBars, FaTimes, FaShieldAlt, FaUser } from 'react-icons/fa';

const Navbar = ({ isAuthorityView, toggleView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and App Name */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="absolute inset-0 bg-primary-500 rounded-xl blur-sm opacity-30"></div>
              <div className="relative bg-gradient-to-br from-primary-500 to-primary-700 p-2 rounded-xl">
                <FaWater className="text-white text-2xl" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient">AquaWatch</h1>
              <p className="text-xs text-secondary-500 font-medium">Water Hazard Monitoring</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {isAuthorityView ? (
              <>
                <NavLink 
                  to="/authority/dashboard" 
                  className={({ isActive }) => 
                    `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary-100 text-primary-700 shadow-soft' 
                        : 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50'
                    }`
                  }
                >
                  Dashboard
                </NavLink>
                <NavLink 
                  to="/authority/reports" 
                  className={({ isActive }) => 
                    `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary-100 text-primary-700 shadow-soft' 
                        : 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50'
                    }`
                  }
                >
                  Manage Reports
                </NavLink>
                <NavLink 
                  to="/authority/alert" 
                  className={({ isActive }) => 
                    `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary-100 text-primary-700 shadow-soft' 
                        : 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50'
                    }`
                  }
                >
                  Generate Alert
                </NavLink>
              </>
            ) : (
              <>
                <NavLink 
                  to="/" 
                  className={({ isActive }) => 
                    `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary-100 text-primary-700 shadow-soft' 
                        : 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50'
                    }`
                  }
                >
                  Submit Report
                </NavLink>
                <NavLink 
                  to="/map" 
                  className={({ isActive }) => 
                    `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary-100 text-primary-700 shadow-soft' 
                        : 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50'
                    }`
                  }
                >
                  Hazard Map
                </NavLink>
                <NavLink 
                  to="/emergency" 
                  className={({ isActive }) => 
                    `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-primary-100 text-primary-700 shadow-soft' 
                        : 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50'
                    }`
                  }
                >
                  Emergency Info
                </NavLink>
              </>
            )}
          </div>
          
          {/* View Toggle Switch and Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* View Toggle Switch */}
            <div className="hidden sm:flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <FaUser className="text-secondary-400 text-sm" />
                <span className="text-sm font-medium text-secondary-600">
                  {isAuthorityView ? 'Authority' : 'Citizen'}
                </span>
              </div>
              <label htmlFor="toggle" className="flex items-center cursor-pointer group">
                <div className="relative">
                  <input 
                    id="toggle" 
                    type="checkbox" 
                    className="sr-only" 
                    checked={isAuthorityView} 
                    onChange={toggleView} 
                  />
                  <div className={`w-12 h-6 rounded-full shadow-inner transition-all duration-300 ${
                    isAuthorityView ? 'bg-primary-500' : 'bg-accent-high-500'
                  }`}></div>
                  <div className={`absolute w-5 h-5 bg-white rounded-full shadow-lg -left-0.5 -top-0.5 transition-all duration-300 transform ${
                    isAuthorityView ? 'translate-x-6' : 'translate-x-0'
                  }`}></div>
                </div>
              </label>
              <FaShieldAlt className="text-secondary-400 text-sm" />
            </div>

            {/* Mobile menu button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-xl text-secondary-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
            >
              {isMobileMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/20 mt-2 pt-4 pb-4 animate-slide-down">
            <div className="space-y-2">
              {isAuthorityView ? (
                <>
                  <NavLink 
                    to="/authority/dashboard" 
                    className="block px-4 py-3 rounded-xl font-medium text-secondary-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Dashboard
                  </NavLink>
                  <NavLink 
                    to="/authority/reports" 
                    className="block px-4 py-3 rounded-xl font-medium text-secondary-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Manage Reports
                  </NavLink>
                  <NavLink 
                    to="/authority/alert" 
                    className="block px-4 py-3 rounded-xl font-medium text-secondary-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Generate Alert
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink 
                    to="/" 
                    className="block px-4 py-3 rounded-xl font-medium text-secondary-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Submit Report
                  </NavLink>
                  <NavLink 
                    to="/map" 
                    className="block px-4 py-3 rounded-xl font-medium text-secondary-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Hazard Map
                  </NavLink>
                  <NavLink 
                    to="/emergency" 
                    className="block px-4 py-3 rounded-xl font-medium text-secondary-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Emergency Info
                  </NavLink>
                </>
              )}
              
              {/* Mobile View Toggle */}
              <div className="pt-4 border-t border-white/20">
                <div className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <FaUser className="text-secondary-400 text-sm" />
                    <span className="text-sm font-medium text-secondary-600">
                      {isAuthorityView ? 'Authority' : 'Citizen'} View
                    </span>
                  </div>
                  <label htmlFor="toggle-mobile" className="flex items-center cursor-pointer">
                    <div className="relative">
                      <input 
                        id="toggle-mobile" 
                        type="checkbox" 
                        className="sr-only" 
                        checked={isAuthorityView} 
                        onChange={toggleView} 
                      />
                      <div className={`w-10 h-5 rounded-full shadow-inner transition-all duration-300 ${
                        isAuthorityView ? 'bg-primary-500' : 'bg-accent-high-500'
                      }`}></div>
                      <div className={`absolute w-4 h-4 bg-white rounded-full shadow -left-0.5 -top-0.5 transition-all duration-300 ${
                        isAuthorityView ? 'translate-x-5' : 'translate-x-0'
                      }`}></div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;