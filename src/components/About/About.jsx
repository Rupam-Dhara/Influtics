import React from 'react';

import Footer from '../Footer/Footer';

const About = () => {
  const socialStats = [
    {
      platform: 'Facebook',
      followers: '20.8K',
      action: 'Follow Me',
      icon: '📘',
      color: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      platform: 'Instagram',
      followers: '30.8K',
      action: 'Follow Me',
      icon: '📷',
      color: 'bg-pink-100',
      textColor: 'text-pink-600'
    },
    {
      platform: 'Tiktok',
      followers: '2.5M',
      action: 'Follow Me',
      icon: '🎵',
      color: 'bg-black',
      textColor: 'text-white'
    },
    {
      platform: 'YouTube',
      followers: '1.69M',
      action: 'Subscribe',
      icon: '▶️',
      color: 'bg-red-100',
      textColor: 'text-red-600'
    }
  ];

  const categories = ['Music', 'Sports', 'Gaming', 'Fashion', 'Art', 'Photography'];
  const instagramPosts = [
    'BIG IN 06-10-2023',
    'STUDIO SESSION 05-10-2023',
    'LIVE STREAM 04-10-2023',
    'BEHIND SCENES 03-10-2023'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      
      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main About Content - 3 columns */}
          <div className="lg:col-span-3">
            {/* Hero Section */}
            <section className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12">
                  <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
                    About Influtics
                  </h1>
                  <p className="text-xl text-gray-600 mb-6">
                    Social Media Influencer & Content Creator
                  </p>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Welcome to my world! I'm passionate about creating content that inspires, 
                    entertains, and connects people from all around the globe. With millions 
                    of followers across various platforms, I've built a community that values 
                    authenticity and meaningful engagement.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200">
                      Follow My Journey
                    </button>
                    <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200">
                      View My Work
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"
                    alt="Influtics"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>

            {/* Social Stats */}
            <section className="bg-white rounded-xl shadow-md p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Connect With Me</h2>
              <p className="text-gray-600 text-center mb-8">Join my growing community across all platforms</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {socialStats.map((social, index) => (
                  <div 
                    key={index} 
                    className={`${social.color} rounded-xl p-6 text-center hover:scale-105 transition-transform duration-200 cursor-pointer`}
                  >
                    <div className="text-3xl mb-3">{social.icon}</div>
                    <h3 className={`font-bold text-lg mb-1 ${social.textColor}`}>{social.platform}</h3>
                    <p className="text-gray-700 text-sm mb-4">{social.followers} followers</p>
                    <button className={`w-full ${social.textColor} bg-white px-4 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors duration-200 border border-current`}>
                      {social.action}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Additional About Content */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">My Story</h2>
              <div className="prose prose-lg text-gray-600">
                <p className="mb-4">
                  Welcome to Influtics! I'm a passionate social media influencer dedicated to creating 
                  authentic content that inspires and engages audiences across multiple platforms.
                </p>
                <p className="mb-4">
                  With over 2.5 million followers across various social media platforms, I've built 
                  a community that values genuine connections and meaningful content. My journey 
                  started as a hobby and has grown into a full-time career that I'm truly passionate about.
                </p>
                <p className="mb-4">
                  I believe in the power of social media to create positive change, build communities, 
                  and inspire creativity. Through my content, I aim to share valuable insights, 
                  entertainment, and authentic experiences with my amazing followers.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar - 1 column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Newsletter */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Influtics</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200">
                  Get Newsletter
                </button>
              </div>
            </div>

            {/* Get in Touch */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Get in Touch</h3>
              <div className="flex items-center space-x-3 text-gray-600">
                <span className="text-blue-500 text-xl">✉️</span>
                <div>
                  <p className="font-medium">Email Me</p>
                  <p className="text-sm">contact.me@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Browse Categories */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Browse Categories</h3>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((category, index) => (
                  <a
                    key={index}
                    href="#"
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-blue-50 text-sm text-center"
                  >
                    {category}
                  </a>
                ))}
              </div>
            </div>

            {/* Instagram Feed */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Instagram feed</h3>
              <div className="space-y-3">
                {instagramPosts.map((post, index) => (
                  <div 
                    key={index}
                    className="text-gray-600 border-l-4 border-purple-500 pl-4 py-2 bg-purple-50 rounded-r-lg hover:bg-purple-100 transition-colors duration-200 cursor-pointer text-sm"
                  >
                    {post}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
