// import React, { useState } from 'react';

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: ''
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const contactMethods = [
//     {
//       icon: '📧',
//       title: 'Email Us',
//       description: 'We\'ll respond quickly',
//       details: 'contact@influtics.com',
//       link: 'mailto:contact@influtics.com'
//     },
//     {
//       icon: '📱',
//       title: 'WhatsApp',
//       description: 'Chat with us directly',
//       details: '+1 (555) 123-4567',
//       link: 'https://wa.me/15551234567'
//     },
//     {
//       icon: '💬',
//       title: 'Social Media',
//       description: 'DM us on platforms',
//       details: '@influtics',
//       link: 'https://instagram.com/influtics'
//     },
//     {
//       icon: '🎥',
//       title: 'Live Chat',
//       description: '24/7 support available',
//       details: 'Start chatting now',
//       link: '#chat'
//     }
//   ];

//   const socialLinks = [
//     { name: 'Instagram', icon: '📷', url: 'https://instagram.com/influtics' },
//     { name: 'YouTube', icon: '🎬', url: 'https://youtube.com/influtics' },
//     { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/influtics' },
//     { name: 'TikTok', icon: '🎵', url: 'https://tiktok.com/@influtics' },
//     { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/company/influtics' }
//   ];

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
    
//     // Simulate API call
//     await new Promise(resolve => setTimeout(resolve, 2000));
    
//     console.log('Form submitted:', formData);
//     setIsSubmitting(false);
//     alert('Thank you for your message! We\'ll get back to you soon.');
//     setFormData({ name: '', email: '', subject: '', message: '' });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
//       <div className="container mx-auto px-4">
//         {/* Hero Section */}
//         <section className="text-center mb-16">
//           <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6">
//             Get In <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
//           </h1>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//             Ready to collaborate or have questions? We'd love to hear from you. 
//             Send us a message and we'll respond as soon as possible.
//           </p>
//         </section>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
//           {/* Contact Form */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500">
//               <h2 className="text-3xl font-bold text-gray-800 mb-2">Send us a Message</h2>
//               <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>
              
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                       Full Name *
//                     </label>
//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Enter your full name"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-gray-700 mb-2">
//                       Email Address *
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="Enter your email"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//                       required
//                     />
//                   </div>
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Subject *
//                   </label>
//                   <input
//                     type="text"
//                     name="subject"
//                     value={formData.subject}
//                     onChange={handleChange}
//                     placeholder="What's this about?"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
//                     required
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-2">
//                     Message *
//                   </label>
//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     rows="6"
//                     placeholder="Tell us about your project or inquiry..."
//                     className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
//                     required
//                   ></textarea>
//                 </div>
                
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
//                 >
//                   {isSubmitting ? (
//                     <div className="flex items-center justify-center">
//                       <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                       Sending Message...
//                     </div>
//                   ) : (
//                     'Send Message'
//                   )}
//                 </button>
//               </form>
//             </div>
//           </div>

//           {/* Contact Information */}
//           <div className="space-y-6">
//             {/* Contact Methods */}
//             <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-500">
//               <h3 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h3>
//               <div className="space-y-4">
//                 {contactMethods.map((method, index) => (
//                   <a
//                     key={index}
//                     href={method.link}
//                     className="flex items-start space-x-4 p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 group"
//                   >
//                     <div className="text-2xl group-hover:scale-110 transition-transform duration-300">
//                       {method.icon}
//                     </div>
//                     <div className="flex-1">
//                       <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
//                         {method.title}
//                       </h4>
//                       <p className="text-sm text-gray-600">{method.description}</p>
//                       <p className="text-blue-600 font-medium text-sm mt-1">{method.details}</p>
//                     </div>
//                   </a>
//                 ))}
//               </div>
//             </div>

//             {/* Social Media */}
//             <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-xl p-6 text-white">
//               <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
//               <p className="text-blue-100 mb-6">Stay connected across all platforms</p>
//               <div className="grid grid-cols-2 gap-3">
//                 {socialLinks.map((social, index) => (
//                   <a
//                     key={index}
//                     href={social.url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center space-x-2 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 group"
//                   >
//                     <span className="text-lg group-hover:scale-110 transition-transform duration-300">
//                       {social.icon}
//                     </span>
//                     <span className="text-sm font-medium">{social.name}</span>
//                   </a>
//                 ))}
//               </div>
//             </div>

//             {/* Quick Stats */}
//             <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-500">
//               <h3 className="text-2xl font-bold text-gray-800 mb-4">Why Choose Us?</h3>
//               <div className="space-y-4">
//                 {[
//                   { stat: '24h', label: 'Average Response Time' },
//                   { stat: '1000+', label: 'Projects Completed' },
//                   { stat: '50+', label: 'Countries Reached' },
//                   { stat: '99%', label: 'Client Satisfaction' }
//                 ].map((item, index) => (
//                   <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors duration-200">
//                     <span className="text-2xl font-bold text-blue-600">{item.stat}</span>
//                     <span className="text-sm text-gray-600 text-right">{item.label}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* FAQ Section */}
//         <section className="bg-white rounded-2xl shadow-xl p-8 mb-16 hover:shadow-2xl transition-all duration-500">
//           <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Frequently Asked Questions</h2>
//           <p className="text-gray-600 text-center mb-8">Quick answers to common questions</p>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {[
//               {
//                 question: "How quickly do you respond to inquiries?",
//                 answer: "We typically respond within 2-4 hours during business hours, and always within 24 hours maximum."
//               },
//               {
//                 question: "Do you offer custom content creation?",
//                 answer: "Yes! We specialize in creating custom content tailored to your brand and audience needs."
//               },
//               {
//                 question: "What are your rates for collaborations?",
//                 answer: "Rates vary based on project scope, platform, and deliverables. Contact us for a custom quote."
//               },
//               {
//                 question: "Which social media platforms do you work with?",
//                 answer: "We work across all major platforms including Instagram, YouTube, TikTok, Twitter, and LinkedIn."
//               }
//             ].map((faq, index) => (
//               <div key={index} className="p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 group">
//                 <h4 className="font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
//                   {faq.question}
//                 </h4>
//                 <p className="text-gray-600 text-sm">{faq.answer}</p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Newsletter CTA */}
//         <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-center text-white">
//           <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
//           <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
//             Subscribe to our newsletter for the latest updates, tips, and exclusive content from Influtics.
//           </p>
//           <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="flex-1 px-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
//             />
//             <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap">
//               Subscribe Now
//             </button>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default Contact;

import React, { useState, useEffect } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  // Animation on load
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Mouse move effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email Us',
      description: 'We\'ll respond quickly',
      details: 'contact@influtics.com',
      link: 'mailto:contact@influtics.com',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: '📱',
      title: 'WhatsApp',
      description: 'Chat with us directly',
      details: '+1 (555) 123-4567',
      link: 'https://wa.me/15551234567',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: '💬',
      title: 'Social Media',
      description: 'DM us on platforms',
      details: '@influtics',
      link: 'https://instagram.com/influtics',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: '🎥',
      title: 'Live Chat',
      description: '24/7 support available',
      details: 'Start chatting now',
      link: '#chat',
      color: 'from-pink-500 to-pink-600'
    }
  ];

  const socialLinks = [
    { name: 'Instagram', icon: '📷', url: 'https://instagram.com/influtics', color: 'hover:bg-pink-500' },
    { name: 'YouTube', icon: '🎬', url: 'https://youtube.com/influtics', color: 'hover:bg-red-500' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/influtics', color: 'hover:bg-blue-400' },
    { name: 'TikTok', icon: '🎵', url: 'https://tiktok.com/@influtics', color: 'hover:bg-black' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/company/influtics', color: 'hover:bg-blue-600' }
  ];

  const stats = [
    { stat: '24h', label: 'Average Response Time', icon: '⚡' },
    { stat: '1000+', label: 'Projects Completed', icon: '🚀' },
    { stat: '50+', label: 'Countries Reached', icon: '🌎' },
    { stat: '99%', label: 'Client Satisfaction', icon: '⭐' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call with progress
    await new Promise(resolve => {
      const interval = setInterval(() => {
        // Simulate progress
      }, 100);
      setTimeout(() => {
        clearInterval(interval);
        resolve();
      }, 2000);
    });
    
    console.log('Form submitted:', formData);
    setIsSubmitting(false);
    
    // Success animation
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.classList.add('bg-green-500');
      setTimeout(() => {
        submitBtn.classList.remove('bg-green-500');
      }, 2000);
    }
    
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -left-10 w-20 h-20 bg-blue-200 rounded-full blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-1/4 -right-10 w-16 h-16 bg-purple-200 rounded-full blur-xl opacity-40 animate-bounce"></div>
        <div className="absolute bottom-1/3 left-1/4 w-12 h-12 bg-pink-200 rounded-full blur-xl opacity-50 animate-ping"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-green-200 rounded-full blur-xl opacity-30 animate-pulse"></div>
      </div>

      {/* Custom Cursor Follower */}
      <div 
        className="fixed w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-100 ease-out"
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Hero Section with Animation */}
        <section className={`text-center mb-16 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="relative inline-block">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6 relative">
              Get In <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-gradient">Touch</span>
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to collaborate or have questions? We'd love to hear from you. 
            Send us a message and we'll respond as soon as possible.
          </p>
          
          {/* Animated scroll indicator */}
          <div className="mt-12 animate-bounce">
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Form with Enhanced Interactions */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-500 border border-white/20 group">
              <div className="flex items-center mb-6">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 animate-pulse"></div>
                <h2 className="text-3xl font-bold text-gray-800">Send us a Message</h2>
              </div>
              <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-semibold text-gray-700 mb-2 transition-all duration-300 group-focus-within:text-blue-600">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 hover:shadow-lg"
                      required
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-semibold text-gray-700 mb-2 transition-all duration-300 group-focus-within:text-blue-600">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 hover:shadow-lg"
                      required
                    />
                  </div>
                </div>
                
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 transition-all duration-300 group-focus-within:text-blue-600">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 hover:shadow-lg"
                    required
                  />
                </div>
                
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 transition-all duration-300 group-focus-within:text-blue-600">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Tell us about your project or inquiry..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 hover:shadow-lg resize-none"
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed shadow-lg hover:shadow-xl relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">→</span>
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information with Enhanced Cards */}
          <div className="space-y-6">
            {/* Contact Methods */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-500 border border-white/20 group">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 animate-pulse"></span>
                Get in Touch
              </h3>
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.link}
                    className="flex items-start space-x-4 p-4 rounded-xl border border-gray-200 hover:border-transparent hover:shadow-lg transition-all duration-300 group/item relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${method.color} opacity-0 group-hover/item:opacity-5 transition-opacity duration-300`}></div>
                    <div className="text-2xl group-hover/item:scale-110 group-hover/item:rotate-12 transition-transform duration-300 relative z-10">
                      {method.icon}
                    </div>
                    <div className="flex-1 relative z-10">
                      <h4 className="font-semibold text-gray-800 group-hover/item:text-blue-600 transition-colors duration-200">
                        {method.title}
                      </h4>
                      <p className="text-sm text-gray-600">{method.description}</p>
                      <p className="text-blue-600 font-medium text-sm mt-1 group-hover/item:translate-x-2 transition-transform duration-200">
                        {method.details}
                      </p>
                    </div>
                    <div className="text-gray-400 group-hover/item:text-blue-600 transition-colors duration-200 relative z-10">
                      →
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Media with Hover Effects */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-2xl p-6 text-white hover:shadow-3xl transition-all duration-500 group">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <span className="w-2 h-2 bg-white rounded-full mr-3 animate-pulse"></span>
                Follow Us
              </h3>
              <p className="text-blue-100 mb-6">Stay connected across all platforms</p>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center space-x-2 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 group/item ${social.color} backdrop-blur-sm`}
                  >
                    <span className="text-lg group-hover/item:scale-110 group-hover/item:rotate-12 transition-transform duration-300">
                      {social.icon}
                    </span>
                    <span className="text-sm font-medium group-hover/item:translate-x-1 transition-transform duration-200">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Animated Stats */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-500 border border-white/20 group">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="w-2 h-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-3 animate-pulse"></span>
                Why Choose Us?
              </h3>
              <div className="space-y-4">
                {stats.map((item, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-gray-50 to-blue-50 hover:from-blue-50 hover:to-purple-50 transition-all duration-300 group/item border border-transparent hover:border-blue-200 cursor-pointer"
                    onMouseEnter={() => {}}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl group-hover/item:scale-110 transition-transform duration-300">
                        {item.icon}
                      </span>
                      <div>
                        <div className="text-2xl font-bold text-blue-600 group-hover/item:scale-110 transition-transform duration-300">
                          {item.stat}
                        </div>
                        <div className="text-sm text-gray-600">{item.label}</div>
                      </div>
                    </div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full group-hover/item:scale-150 transition-transform duration-300"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive FAQ Section */}
        <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-16 hover:shadow-3xl transition-all duration-500 border border-white/20">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-center mb-8">Quick answers to common questions</p>
          
          <div className="space-y-4">
            {[
              {
                question: "How quickly do you respond to inquiries?",
                answer: "We typically respond within 2-4 hours during business hours, and always within 24 hours maximum."
              },
              {
                question: "Do you offer custom content creation?",
                answer: "Yes! We specialize in creating custom content tailored to your brand and audience needs."
              },
              {
                question: "What are your rates for collaborations?",
                answer: "Rates vary based on project scope, platform, and deliverables. Contact us for a custom quote."
              },
              {
                question: "Which social media platforms do you work with?",
                answer: "We work across all major platforms including Instagram, YouTube, TikTok, Twitter, and LinkedIn."
              }
            ].map((faq, index) => (
              <div 
                key={index} 
                className={`border border-gray-200 rounded-xl transition-all duration-300 cursor-pointer group ${
                  activeFAQ === index 
                    ? 'bg-blue-50 border-blue-300 shadow-lg' 
                    : 'hover:border-blue-200 hover:bg-blue-50'
                }`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="p-6 flex items-center justify-between">
                  <h4 className={`font-semibold transition-colors duration-200 ${
                    activeFAQ === index ? 'text-blue-600' : 'text-gray-800 group-hover:text-blue-600'
                  }`}>
                    {faq.question}
                  </h4>
                  <div className={`transform transition-transform duration-300 ${
                    activeFAQ === index ? 'rotate-180 text-blue-600' : 'text-gray-400'
                  }`}>
                    ▼
                  </div>
                </div>
                <div className={`px-6 transition-all duration-300 overflow-hidden ${
                  activeFAQ === index ? 'max-h-48 pb-6' : 'max-h-0'
                }`}>
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Enhanced Newsletter CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-2xl p-8 text-center text-white hover:shadow-3xl transition-all duration-500 group relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-20 h-20 bg-white rounded-full animate-ping"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-white rounded-full animate-bounce"></div>
          </div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto text-lg">
              Subscribe to our newsletter for the latest updates, tips, and exclusive content from Influtics.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300 hover:shadow-lg"
                required
              />
              <button 
                type="submit"
                className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg whitespace-nowrap group/btn"
              >
                <span className="flex items-center">
                  Subscribe Now
                  <span className="ml-2 group-hover/btn:translate-x-1 transition-transform duration-200">→</span>
                </span>
              </button>
            </form>
          </div>
        </section>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <button className="w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group">
          <span className="text-xl group-hover:rotate-90 transition-transform duration-300">💬</span>
        </button>
      </div>
    </div>
  );
};

export default Contact;