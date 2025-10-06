
import React, { useState } from 'react';

const Hero = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <section className="bg-gradient-to-br from-purple-50 to-blue-50 py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Content */}
          <div className="space-y-6">
            {/* Like Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">Bryan has liked</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Linda Susan</span><br />
              <span className="text-2xl lg:text-4xl text-gray-700">Beauty & Lifestyle Influencer</span>
            </h1>

            {/* Stats */}
            <div className="flex items-center gap-4 lg:gap-8">
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-gray-900">74K</div>
                <div className="text-sm text-gray-600">Followers</div>
              </div>
              <div className="w-px h-8 lg:h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-gray-900">1.2K</div>
                <div className="text-sm text-gray-600">Following</div>
              </div>
              <div className="w-px h-8 lg:h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-gray-900">256</div>
                <div className="text-sm text-gray-600">Posts</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl text-sm lg:text-base">
                About Me
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-semibold hover:border-purple-500 hover:text-purple-600 transition-all duration-300 transform hover:-translate-y-1 text-sm lg:text-base">
                Contact Me
              </button>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center gap-4 lg:gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Live Now</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">2.5M Total Reach</span>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative">
            {/* Main Profile Image */}
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=700&q=80"
                alt="Linda Susan"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-sm p-3 lg:p-4 rounded-2xl shadow-lg">
                <div className="text-center">
                  <div className="text-xl lg:text-2xl font-bold text-purple-600">74K</div>
                  <div className="text-xs text-gray-600">Followers</div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-2 lg:p-3 rounded-2xl shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span className="text-xs lg:text-sm font-semibold">Online</span>
                </div>
              </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-purple-200 rounded-full opacity-50 blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-200 rounded-full opacity-50 blur-xl"></div>
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-4 lg:p-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            
            {/* Mobile Menu Button */}
            <div className="lg:hidden w-full flex justify-between items-center">
              <div className="text-xl font-bold text-gray-800">Influtics</div>
              <button 
                onClick={toggleMobileMenu}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <nav className={`${
              isMobileMenuOpen ? 'flex' : 'hidden'
            } lg:flex flex-col lg:flex-row lg:flex-wrap justify-center gap-4 lg:gap-8 w-full lg:w-auto`}>
              {['Home', 'About Me', 'Streaming Videos', 'Pages', 'Blog', 'Contact'].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium relative group py-2 lg:py-0 text-center lg:text-left"
                >
                  {item}
                  <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 lg:left-0 lg:transform-none w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </nav>
            
            {/* Follow Button */}
            <button className={`${
              isMobileMenuOpen ? 'flex' : 'hidden'
            } lg:flex bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg items-center gap-2 w-full lg:w-auto justify-center mt-4 lg:mt-0`}>
              <span>+ Follow Me</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>

        {/* Social Proof Banner */}
        <div className="mt-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-4 text-white text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Bryan has liked</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/30"></div>
            <div className="text-sm font-medium">74K Followers</div>
            <div className="hidden sm:block w-px h-4 bg-white/30"></div>
            <div className="text-sm font-medium">2.5M+ Total Views</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;