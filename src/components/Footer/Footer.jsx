// 
import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
    alert('Thank you for subscribing!');
  };

  const socialStats = [
    { platform: 'Facebook', followers: '20.8K', action: 'Follow Me', icon: '📘' },
    { platform: 'Instagram', followers: '30.8K', action: 'Follow Me', icon: '📷' },
    { platform: 'Tiktok', followers: '2.5M', action: 'Follow Me', icon: '🎵' },
    { platform: 'YouTube', followers: '1.69M', action: 'Subscribe', icon: '▶️' }
  ];

  const categories = ['Music', 'Sports', 'Gaming', 'Fashion', 'Art', 'Photography'];

  const instagramPosts = [
    'BIG IN 06-10-2023',
    'STUDIO SESSION 05-10-2023', 
    'LIVE STREAM 04-10-2023',
    'BEHIND SCENES 03-10-2023'
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Social Media Stats Section */}
      <section className="border-b border-gray-700">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {socialStats.map((social, index) => (
              <div key={index} className="text-center p-4 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors duration-200">
                <div className="text-2xl mb-2">{social.icon}</div>
                <h3 className="font-bold text-lg mb-1">{social.platform}</h3>
                <p className="text-gray-300 text-sm mb-3">{social.followers} followers</p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200">
                  {social.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Newsletter Section */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Influtics</h2>
              <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-200"
                >
                  Get Newsletter
                </button>
              </form>
            </div>
          </div>

          {/* Get in Touch & Categories */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="text-blue-400">✉️</span>
                <span>contact.me@gmail.com</span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Browse Categories</h3>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((category, index) => (
                  <a
                    key={index}
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors duration-200 py-1 px-2 rounded hover:bg-gray-750 text-sm"
                  >
                    {category}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Instagram Feed */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Instagram feed</h3>
            <div className="space-y-2">
              {instagramPosts.map((post, index) => (
                <div 
                  key={index}
                  className="text-gray-300 border-l-4 border-purple-500 pl-3 py-2 bg-gray-800 rounded-r hover:bg-gray-750 transition-colors duration-200 cursor-pointer text-sm"
                >
                  {post}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="text-center text-gray-400">
            <p>Copyright ©2024 Developed by Influtics. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;