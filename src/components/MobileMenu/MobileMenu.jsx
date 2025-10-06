import React from 'react';
import { Link } from 'react-router-dom';

const MobileMenu = ({ isOpen, onClose, navItems, shopItems, location }) => {
  return (
    <div className={`
      fixed top-0 right-0 h-full w-80 bg-gradient-to-br from-white to-gray-50/95 backdrop-blur-xl shadow-2xl z-50 lg:hidden
      transform transition-all duration-500 ease-out
      ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      border-l border-gray-200/60
    `}>
      {/* Mobile Menu Header */}
      <div className="p-6 border-b border-gray-200/60 bg-gradient-to-r from-purple-500/5 to-pink-500/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">I</span>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-20 blur"></div>
            </div>
            <div>
              <div className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Influtics
              </div>
              <div className="text-xs text-gray-600 font-medium">Influence • Create • Inspire</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-200 hover:to-gray-100 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <div className="p-6 overflow-y-auto h-full pb-32 mobile-menu-scroll">
        {/* Social Badge - Mobile */}
        <div className="mb-6">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-3 rounded-xl text-center shadow-lg">
            <span className="flex items-center justify-center space-x-2 font-semibold">
              <span className="text-yellow-300 animate-pulse">👑</span>
              <span>@facebook</span>
              <span className="text-yellow-300">⭐</span>
            </span>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="space-y-2 mb-8">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={onClose}
              className={`
                block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 relative overflow-hidden group
                ${location.pathname === item.path
                  ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-600 border-l-4 border-purple-500 shadow-inner'
                  : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-purple-600'
                }
              `}
            >
              <span className="relative z-10 flex items-center space-x-3">
                <span className="text-lg transform group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
                <span className="font-semibold">{item.name}</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
            </Link>
          ))}
        </nav>

        {/* Follow Button - Mobile */}
        <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 mb-6 group">
          <span className="text-lg group-hover:rotate-90 transition-transform duration-300">+</span>
          <span className="text-base">Follow Me</span>
          <span className="group-hover:scale-110 transition-transform duration-300">❤️</span>
        </button>

        {/* Quick Actions */}
        <div className="bg-gradient-to-br from-purple-50/80 to-pink-50/80 rounded-2xl p-4 border border-purple-200/50 backdrop-blur-sm">
          <h3 className="font-bold text-gray-800 mb-3 text-sm flex items-center space-x-2">
            <span>⚡</span>
            <span>Quick Access</span>
          </h3>
          <div className="space-y-2">
            <button className="w-full text-left p-3 rounded-xl bg-white/80 hover:bg-white transition-all duration-300 flex items-center space-x-3 group hover:shadow-md">
              <span className="text-lg group-hover:scale-110 transition-transform duration-300">📱</span>
              <span className="font-medium">Download App</span>
            </button>
            <button className="w-full text-left p-3 rounded-xl bg-white/80 hover:bg-white transition-all duration-300 flex items-center space-x-3 group hover:shadow-md">
              <span className="text-lg group-hover:scale-110 transition-transform duration-300">⭐</span>
              <span className="font-medium">Favorites</span>
            </button>
            <button className="w-full text-left p-3 rounded-xl bg-white/80 hover:bg-white transition-all duration-300 flex items-center space-x-3 group hover:shadow-md">
              <span className="text-lg group-hover:scale-110 transition-transform duration-300">⚙️</span>
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </div>

        {/* Shop Items - Mobile */}
        <div className="mt-6">
          <h3 className="font-bold text-gray-800 mb-3 text-sm flex items-center space-x-2">
            <span>🛍️</span>
            <span>Shop Categories</span>
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {shopItems.map((item, index) => (
              <a
                key={index}
                href="#"
                className="text-xs text-gray-700 hover:text-parple-700 transition-all duration-200 bg-white hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white px-3 py-2 rounded-xl text-center hover:shadow-lg border border-gray-200/60 hover:border-transparent flex flex-col items-center justify-center space-y-1 group"
              >
                <span className="text-base group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;