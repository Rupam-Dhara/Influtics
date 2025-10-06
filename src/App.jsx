
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import BlogPosts from './components/BlogPosts/BlogPosts';
import Newsletter from './components/Newsletter/Newsletter';
import Sidebar from './components/Sidebar/Sidebar';
import Footer from './components/Footer/Footer';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state
  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-pink-50/30">
        <ScrollToTop />
        
        <Routes>
          {/* Home Page Route */}
          <Route path="/" element={
            <div className="animate-fadeIn">
              <Header />
              <Hero />
              <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <BlogPosts />
                  </div>
                  <div className="lg:col-span-1">
                    <Sidebar />
                  </div>
                </div>
              </div>
              <Newsletter />
              <Footer />
            </div>
          } />
          
          {/* About Page Route */}
          <Route path="/about" element={
            <div className="animate-fadeIn">
              <Header />
              <About />
              <Footer />
            </div>
          } />
          
          {/* Contact Page Route */}
          <Route path="/contact" element={
            <div className="animate-fadeIn">
              <Header />
              <Contact />
              <Footer />
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;