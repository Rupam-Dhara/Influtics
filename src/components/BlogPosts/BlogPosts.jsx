

import React, { useState, useEffect } from 'react';

const BlogPosts = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const featuredPosts = [
    {
      id: 1,
      title: "The Future of Social Media Influencing",
      excerpt: "Discover how modern products are revolutionizing the way we think about digital content creation and social media influence in the music industry.",
      author: "Admin",
      category: "Music",
      date: "October 10, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80"
    },
    {
      id: 2,
      title: "Building Your Personal Brand Online",
      excerpt: "Explore the latest trends in content creation and learn how influencers are leveraging new tools to enhance their digital presence.",
      author: "Admin",
      category: "Business",
      date: "October 8, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80"
    },
    {
      id: 3,
      title: "Gaming Influencers: The New Celebrities",
      excerpt: "Gaming influencers are finding innovative ways to engage with their audience through cutting-edge streaming technologies.",
      author: "Admin",
      category: "Gaming",
      date: "October 5, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80"
    }
  ];

  const posts = [
    {
      id: 4,
      title: "Fashion Trends in Digital Content",
      excerpt: "How fashion influencers are shaping trends and creating engaging content for their audiences across multiple platforms.",
      author: "Admin",
      category: "Fashion",
      date: "October 3, 2024",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80"
    },
    {
      id: 5,
      title: "The Art of Photography in Social Media",
      excerpt: "Learn how photography skills can elevate your social media presence and create stunning visual content.",
      author: "Admin",
      category: "Photography",
      date: "October 1, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80"
    },
    {
      id: 6,
      title: "Sports Influencers Changing the Game",
      excerpt: "How athletes and sports enthusiasts are building massive followings through authentic content and engagement.",
      author: "Admin",
      category: "Sports",
      date: "September 28, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80"
    }
  ];

  const categories = ['Music', 'Sports', 'Gaming', 'Fashion', 'Art', 'Photography'];
  const instagramPosts = [
    'BIG IN 06-10-2023',
    'STUDIO SESSION 05-10-2023',
    'LIVE STREAM 04-10-2023',
    'BEHIND SCENES 03-10-2023'
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featuredPosts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredPosts.length]);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % featuredPosts.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + featuredPosts.length) % featuredPosts.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        {/* REMOVED THE DUPLICATE HEADER SECTION */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Blog Content */}
          <div className="lg:col-span-2">
            {/* Featured Posts Slider */}
            <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden mb-8 group">
              <div className="relative h-96 overflow-hidden">
                {featuredPosts.map((post, index) => (
                  <div
                    key={post.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      index === activeSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    
                    {/* Slide Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <div className="max-w-2xl">
                        <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
                          {post.category}
                        </span>
                        <h2 className="text-3xl font-bold mb-4 leading-tight">
                          {post.title}
                        </h2>
                        <p className="text-gray-200 mb-6 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm">
                            <span>By {post.author}</span>
                            <span>•</span>
                            <span>{post.date}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                          </div>
                          <button className="bg-white text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                            Read More
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Slider Controls */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-lg"
              >
                ←
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-lg"
              >
                →
              </button>

              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {featuredPosts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeSlide ? 'bg-white scale-125' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Section Title */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-8 mb-8 text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Latest Blog Posts
              </h1>
              <p className="text-blue-100 text-lg">
                Discover the latest insights and trends in social media influencing
              </p>
            </div>

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 group">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center text-sm text-gray-600 mb-3 gap-2">
                      <span className="font-medium">By {post.author}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="text-gray-500">{post.date}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="text-blue-600 font-semibold">{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 flex items-center gap-2 group">
                        Read More 
                        <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                      </button>
                      <div className="flex items-center space-x-1 text-gray-400">
                        <span>❤️</span>
                        <span className="text-sm">24</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-12">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Load More Posts
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Newsletter */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">Influtics</h2>
              <p className="text-blue-100 mb-6">Subscribe to get the latest updates</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-blue-100 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent placeholder-blue-200 text-white backdrop-blur-sm"
                  />
                </div>
                <button className="w-full bg-white text-blue-600 py-3 px-6 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg">
                  Get Newsletter
                </button>
              </div>
            </div>

            {/* Get in Touch */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Get in Touch</h3>
              <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg">
                  ✉️
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Email Us</p>
                  <p className="text-sm text-gray-600">contact.me@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Browse Categories */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Browse Categories</h3>
              <ul className="space-y-2">
                {categories.map((category, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center py-3 px-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 group border border-transparent hover:border-blue-100"
                    >
                      <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></span>
                      {category}
                      <span className="ml-auto text-sm text-gray-400 bg-gray-100 px-2 py-1 rounded-full group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors duration-200">
                        12
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instagram Feed */}
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Instagram feed</h3>
              <div className="space-y-3">
                {instagramPosts.map((post, index) => (
                  <div 
                    key={index} 
                    className="text-gray-600 border-l-4 border-purple-500 pl-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-r-xl hover:from-purple-100 hover:to-pink-100 transition-all duration-300 cursor-pointer group transform hover:-translate-x-1"
                  >
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mr-3 group-hover:scale-150 transition-transform duration-200"></span>
                      {post}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modern Footer */}
        <footer className="bg-gradient-to-r from-gray-900 to-black text-white rounded-2xl mt-12 p-8 text-center">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Influtics
            </div>
            <div className="flex space-x-6">
              {['Twitter', 'Instagram', 'YouTube', 'LinkedIn'].map((social, index) => (
                <a key={index} href="#" className="text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110">
                  {social}
                </a>
              ))}
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-6">
            <p className="text-gray-400">
              Copyright ©2024 Developed by Influtics. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default BlogPosts;