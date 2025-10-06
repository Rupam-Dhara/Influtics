

import React, { useState, useRef } from 'react';

const VideoSlider = () => {
  const [email, setEmail] = useState('');
  const [activeVideo, setActiveVideo] = useState(0);
  const scrollRef = useRef(null);

  const videos = [
    {
      id: 1,
      title: "Smiley woman pop party studio medium shot",
      views: "16M views",
      time: "48 minutes ago",
      duration: "3:45",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&w=400&h=250&fit=crop&q=80",
      price: "$3.00",
      originalPrice: "$3.50",
      saved: "$0.50",
      category: "Music Video"
    },
    {
      id: 2,
      title: "Urban dance battle street performance",
      views: "12M views",
      time: "2 hours ago",
      duration: "4:20",
      thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&w=400&h=250&fit=crop&q=80",
      price: "$2.50",
      originalPrice: "$3.00",
      saved: "$0.50",
      category: "Dance"
    },
    {
      id: 3,
      title: "Behind the scenes makeup tutorial",
      views: "8M views",
      time: "5 hours ago",
      duration: "15:30",
      thumbnail: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&w=400&h=250&fit=crop&q=80",
      price: "$4.00",
      originalPrice: "$5.00",
      saved: "$1.00",
      category: "Beauty"
    },
    {
      id: 4,
      title: "Gaming marathon live stream highlights",
      views: "25M views",
      time: "1 day ago",
      duration: "22:15",
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&w=400&h=250&fit=crop&q=80",
      price: "$3.50",
      originalPrice: "$4.00",
      saved: "$0.50",
      category: "Gaming"
    },
    {
      id: 5,
      title: "Fashion week backstage moments",
      views: "6M views",
      time: "2 days ago",
      duration: "8:45",
      thumbnail: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&w=400&h=250&fit=crop&q=80",
      price: "$2.00",
      originalPrice: "$2.50",
      saved: "$0.50",
      category: "Fashion"
    },
    {
      id: 6,
      title: "Cooking challenge with celebrity chef",
      views: "18M views",
      time: "3 days ago",
      duration: "12:30",
      thumbnail: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&w=400&h=250&fit=crop&q=80",
      price: "$3.25",
      originalPrice: "$4.00",
      saved: "$0.75",
      category: "Cooking"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Main newsletter subscription:', email);
    setEmail('');
    alert('Thank you for subscribing to our newsletter!');
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const nextVideo = () => {
    setActiveVideo((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setActiveVideo((prev) => (prev - 1 + videos.length) % videos.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      Header
      <header className="bg-black/80 backdrop-blur-lg border-b border-gray-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Influtics
              </h1>
            </div>
            
            <nav className="flex flex-wrap justify-center gap-4 lg:gap-8">
              {['Home', 'About Me', 'Streaming', 'Videos', 'Pages', 'Blog', 'Contact'].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors duration-200 font-medium text-sm lg:text-base hover:scale-105"
                >
                  {item}
                </a>
              ))}
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5">
                Follow Me
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 lg:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            My Latest Premium Videos
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
            Exclusive content you won't find anywhere else. High-quality videos from your favorite influencer.
          </p>
          
          {/* Featured Video Slider */}
          <div className="relative max-w-6xl mx-auto mb-12 group">
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
              {videos.map((video, index) => (
                <div
                  key={video.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === activeVideo ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  {/* Video Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="max-w-4xl mx-auto">
                      <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        {video.category}
                      </span>
                      <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">
                        {video.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-4 text-lg text-gray-300 mb-6">
                        <span>{video.views}</span>
                        <span>•</span>
                        <span>{video.time}</span>
                        <span>•</span>
                        <span>{video.duration}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-6">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl font-bold text-green-400">{video.price}</span>
                          <span className="text-lg text-gray-400 line-through">{video.originalPrice}</span>
                          <span className="text-sm bg-green-500 text-white px-3 py-1 rounded-full">
                            Saved {video.saved}
                          </span>
                        </div>
                        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg">
                          Watch Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Controls */}
            <button 
              onClick={prevVideo}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
            >
              ←
            </button>
            <button 
              onClick={nextVideo}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
            >
              →
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
              {videos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveVideo(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeVideo ? 'bg-white scale-125' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl text-lg">
            View All Videos
          </button>
        </div>
      </section>

      {/* Video Cards Slider */}
      <section className="py-12 lg:py-20 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Premium Video Collection
          </h2>
          
          <div className="relative">
            <div 
              ref={scrollRef}
              className="flex space-x-6 overflow-x-auto scrollbar-hide scroll-smooth pb-8"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {videos.map((video) => (
                <div 
                  key={video.id}
                  className="flex-shrink-0 w-80 bg-gray-800 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-black/60 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {video.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 bg-black/60 text-white px-2 py-1 rounded text-sm font-semibold">
                      {video.duration}
                    </div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200 transform scale-90 group-hover:scale-100">
                        Play Video
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
                      {video.title}
                    </h3>
                    
                    <div className="flex items-center text-gray-400 text-sm mb-4 space-x-4">
                      <span>{video.views}</span>
                      <span>•</span>
                      <span>{video.time}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-green-400">{video.price}</span>
                        <span className="text-gray-400 line-through text-sm">{video.originalPrice}</span>
                      </div>
                      <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                        Save {video.saved}
                      </span>
                    </div>
                    
                    <button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Scroll Buttons */}
            <button 
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-800 hover:bg-gray-700 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 -translate-x-1/2 shadow-lg"
            >
              ←
            </button>
            <button 
              onClick={scrollRight}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-800 hover:bg-gray-700 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 translate-x-1/2 shadow-lg"
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gray-800 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Influtics
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
            Stay updated with the latest trends, tips, and insights from the world of social media influencing.
            Get exclusive access to premium content and early releases.
          </p>
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5 whitespace-nowrap text-lg"
            >
              Get Newsletter
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/80 py-8 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            Copyright ©2024 Developed by Influtics. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default VideoSlider;