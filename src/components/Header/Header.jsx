
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MobileMenu from '../MobileMenu/MobileMenu';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isShopDropdownOpen, setIsShopDropdownOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: '🏠' },
    { name: 'About Me', path: '/about', icon: '👤' },
    { name: 'Streaming',icon: '🎬' },
    { name: 'Pages',  icon: '📄' },
    { name: 'Blog',  icon: '📝' },
    { name: 'Contact', path: '/contact', icon: '📞' }
  ];

  const shopItems = [
    { name: 'Video Shop', icon: '🎥' },
    { name: 'Video Shop Details', icon: '📹' },
    { name: 'Services', icon: '🛠️' },
    { name: 'Service Details', icon: '⚙️' },
    { name: 'Checkout', icon: '🛒' },
    { name: 'Sign Up', icon: '📝' },
    { name: 'Sign In', icon: '🔐' },
    { name: 'Pricing', icon: '💲' }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleShopDropdown = () => {
    setIsShopDropdownOpen(!isShopDropdownOpen);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-xl sticky top-0 z-50 border-b border-gray-200/60">
      <div className="container mx-auto px-4 py-3">
        {/* Main Navigation */}
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 group"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:rotate-12">
                <span className="text-white font-bold text-lg">I</span>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-20 blur-sm group-hover:opacity-30 transition-opacity duration-500"></div>
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Influtics
              </span>
              <div className="text-xs text-gray-500 font-medium">Influence • Create • Inspire</div>
            </div>
          </Link>

          {/* Social Badge - Desktop */}
          <div className="hidden lg:flex items-center">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group">
              <span className="flex items-center space-x-2">
                <span className="group-hover:rotate-12 transition-transform duration-300">👑</span>
                <span>@facebook</span>
                <span className="text-yellow-300 group-hover:bounce">⭐</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 relative group overflow-hidden ${
                  location.pathname === item.path 
                    ? 'text-purple-600 bg-purple-50 shadow-inner' 
                    : 'text-gray-700 hover:text-purple-600 hover:bg-gray-50'
                }`}
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span className="text-sm">{item.icon}</span>
                  <span>{item.name}</span>
                </span>
                {location.pathname === item.path && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              </Link>
            ))}
            
            {/* Follow Button */}
            <button className="ml-2 px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center space-x-2 group">
              <span className="group-hover:rotate-90 transition-transform duration-300">+</span>
              <span>Follow Me</span>
              <span className="group-hover:scale-110 transition-transform duration-300">❤️</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-3 rounded-xl bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-200 hover:to-gray-100 transition-all duration-300 shadow-sm hover:shadow-md"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1.5">
              <span className={`block h-0.5 bg-gray-700 transition-all duration-300 ${
                isMobileMenuOpen ? 'w-6 rotate-45 translate-y-2 bg-purple-500' : 'w-6'
              }`}></span>
              <span className={`block h-0.5 bg-gray-700 transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : 'w-5'
              }`}></span>
              <span className={`block h-0.5 bg-gray-700 transition-all duration-300 ${
                isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-2 bg-pink-500' : 'w-4'
              }`}></span>
            </div>
          </button>
        </div>

        {/* Shop Dropdown Section */}
        <div className="mt-4 border-t border-gray-200/60 pt-4">
          <div className="flex items-center justify-between">
            <button
              onClick={toggleShopDropdown}
              className="flex items-center space-x-2 text-gray-700 hover:text-purple-600 transition-all duration-200 group"
            >
              <span className="font-semibold text-sm bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                Shop Categories
              </span>
              <svg 
                className={`w-4 h-4 transition-transform duration-300 text-purple-500 ${
                  isShopDropdownOpen ? 'rotate-180' : ''
                }`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Shop Items - Desktop */}
            <div className="hidden lg:flex flex-wrap gap-2">
              {shopItems.map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-xs text-gray-600 hover:text-purple-600 transition-all duration-200 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-purple-50 hover:to-pink-50 px-3 py-1.5 rounded-lg hover:shadow-md border border-gray-200/60 hover:border-purple-200 flex items-center space-x-1.5"
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Shop Dropdown Content - Mobile */}
          {isShopDropdownOpen && (
            <div className="lg:hidden mt-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 animate-fadeIn border border-purple-200/50">
              <div className="grid grid-cols-2 gap-2">
                {shopItems.map((item, index) => (
                  <a
                    key={index}
                    href="#"
                    className="text-xs text-gray-700 hover:text-parple-700 transition-all duration-200 bg-white hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white px-3 py-2 rounded-xl text-center hover:shadow-lg border border-gray-200/60 hover:border-transparent flex items-center justify-center space-x-1.5 group"
                  >
                    <span className="group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`
        fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-all duration-300
        ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
      `} onClick={toggleMobileMenu}></div>

      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={toggleMobileMenu}
        navItems={navItems}
        shopItems={shopItems}
        location={location}
      />
    </header>
  );
};

export default Header;