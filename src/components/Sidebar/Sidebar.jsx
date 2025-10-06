

import React, { useState } from 'react';

const Sidebar = () => {
  const [email, setEmail] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  
  const categories = ['Music', 'Sports', 'Gaming', 'Fashion', 'Art', 'Photography'];
  
  const instagramPosts = [
    {
      id: 1,
      title: 'BIG IN 06-10-2023',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&w=150&h=150&fit=crop&q=80',
      likes: '2.4k',
      comments: '128'
    },
    {
      id: 2,
      title: 'STUDIO SESSION 05-10-2023',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&w=150&h=150&fit=crop&q=80',
      likes: '1.8k',
      comments: '96'
    },
    {
      id: 3,
      title: 'LIVE STREAM 04-10-2023',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&w=150&h=150&fit=crop&q=80',
      likes: '3.2k',
      comments: '245'
    },
    {
      id: 4,
      title: 'BEHIND SCENES 03-10-2023',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&w=150&h=150&fit=crop&q=80',
      likes: '1.5k',
      comments: '87'
    }
  ];

  const featuredImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&w=200&h=150&fit=crop&q=80',
      title: 'Photography Tips',
      category: 'Photography'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&w=200&h=150&fit=crop&q=80',
      title: 'Workout Routine',
      category: 'Sports'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&w=200&h=150&fit=crop&q=80',
      title: 'Music Festival',
      category: 'Music'
    }
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
    alert('Thank you for subscribing!');
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <aside className="space-y-6 lg:space-y-8">
        {/* Get In Touch with Profile */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <div className="text-center mb-6">
            <div className="relative inline-block">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=120&h=120&fit=crop&q=80"
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg mx-auto"
              />
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mt-4">Alex Johnson</h3>
            <p className="text-gray-600 text-sm">Social Media Influencer</p>
            <div className="flex justify-center space-x-4 mt-3 text-sm text-gray-500">
              <span>📸 12.5k</span>
              <span>👥 45.2k</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-600 mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-lg">✉️</span>
            </div>
            <div>
              <p className="font-semibold text-gray-800">Email Us</p>
              <p className="text-sm text-gray-600">contact.me@gmail.com</p>
            </div>
          </div>
          
          {/* Newsletter */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <h4 className="font-semibold text-gray-800 mb-3">Stay Updated</h4>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                Get Newsletter
              </button>
            </form>
          </div>
        </div>

        {/* Featured Images Gallery */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Featured Gallery</h3>
          <div className="grid grid-cols-2 gap-3">
            {featuredImages.map((image) => (
              <div 
                key={image.id}
                className="relative group cursor-pointer rounded-xl overflow-hidden"
                onClick={() => handleImageClick(image)}
              >
                <img 
                  src={image.url}
                  alt={image.title}
                  className="w-full h-24 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-xs font-semibold text-center px-2">View</span>
                </div>
                <div className="absolute bottom-1 left-1 right-1">
                  <span className="text-white text-xs bg-black/60 px-2 py-1 rounded-full truncate">
                    {image.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 py-2 border border-dashed border-gray-300 rounded-xl hover:border-blue-300">
            View All Photos
          </button>
        </div>

        {/* Browse Categories */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Browse Categories</h3>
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
                    {Math.floor(Math.random() * 20) + 5}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Instagram Feed with Images */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-800">Instagram Feed</h3>
            <span className="text-purple-600 text-sm font-semibold">@influtics</span>
          </div>
          
          {/* Instagram Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {instagramPosts.map((post) => (
              <div 
                key={post.id}
                className="relative group cursor-pointer rounded-xl overflow-hidden"
                onClick={() => handleImageClick(post)}
              >
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-24 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2">
                  <div className="flex justify-between text-white text-xs">
                    <span>❤️ {post.likes}</span>
                    <span>💬 {post.comments}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Instagram Posts List */}
          <div className="space-y-3">
            {instagramPosts.map((post, index) => (
              <div 
                key={post.id}
                className="flex items-center gap-3 p-3 text-gray-600 border-l-4 border-purple-500 bg-purple-50 rounded-r-xl hover:bg-purple-100 transition-all duration-300 cursor-pointer group transform hover:-translate-x-1"
                onClick={() => handleImageClick(post)}
              >
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="font-medium text-sm">{post.title}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>❤️ {post.likes}</span>
                    <span>•</span>
                    <span>💬 {post.comments}</span>
                  </div>
                </div>
                <span className="text-purple-600 group-hover:translate-x-1 transition-transform duration-200">→</span>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-4 text-center text-purple-600 font-semibold hover:text-purple-700 transition-colors duration-200 py-2 border border-dashed border-purple-300 rounded-xl hover:bg-purple-50">
            Follow on Instagram
          </button>
        </div>

        {/* Popular Tags */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Popular Tags</h3>
          <div className="flex flex-wrap gap-2">
            {['#Influencer', '#SocialMedia', '#ContentCreator', '#DigitalMarketing', '#Viral', '#Trending', '#Instagram', '#YouTube'].map((tag, index) => (
              <span 
                key={index}
                className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 hover:text-white transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </aside>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-hidden">
            <div className="relative">
              <img 
                src={selectedImage.image || selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-64 object-cover"
              />
              <button 
                onClick={closeImageModal}
                className="absolute top-4 right-4 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors duration-200"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {selectedImage.title}
              </h3>
              {selectedImage.category && (
                <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  {selectedImage.category}
                </span>
              )}
              {(selectedImage.likes || selectedImage.comments) && (
                <div className="flex space-x-4 text-gray-600 mt-4">
                  {selectedImage.likes && (
                    <span>❤️ {selectedImage.likes} likes</span>
                  )}
                  {selectedImage.comments && (
                    <span>💬 {selectedImage.comments} comments</span>
                  )}
                </div>
              )}
              <div className="flex space-x-3 mt-6">
                <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-200">
                  Download
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:border-blue-300 hover:text-blue-600 transition-colors duration-200">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;