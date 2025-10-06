import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          {/* Outer spinning circle */}
          <div className="w-20 h-20 border-4 border-purple-200 rounded-full animate-spin"></div>
          
          {/* Inner circle with gradient */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse shadow-lg"></div>
          </div>
        </div>
        
        <div className="mt-6">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Influtics
          </div>
          <p className="text-gray-600 font-medium animate-pulse">
            Loading amazing content...
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;