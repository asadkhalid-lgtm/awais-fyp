import React from 'react';
import App from './Carousel';
import { Link } from 'react-router-dom';
// Main App component for the Homepage
const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Tailwind CSS CDN for styling */}
      
      {/* Inter font for better readability */}
      

      

      {/* Header Section */}
    
      {/* Hero Section */}
      <section className="bg-[linear-gradient(to_bottom,#2E0F33,#6F2870)] text-white py-10 sm:py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {/* Simple SVG pattern for background */}
          <svg className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="url(#pattern0)" />
            <defs>
              <pattern id="pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
                <use xlinkHref="#path0_fill" transform="scale(0.005)" />
              </pattern>
              <path id="path0_fill" fillRule="evenodd" clipRule="evenodd" d="M0 0H200V200H0V0ZM10 10V190H190V10H10Z" />
            </defs>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="flex justify-center mb-6">
          <img             src="/logo.png"
            alt="NCBA&E Logo"
            className="h-28 sm:h-36 lg:h-44 w-auto drop-shadow-lg"
          />
        </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-in-up">
            Your Future Begins Here
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl mb-10 opacity-90 animate-fade-in-up delay-200">
            Discover world-class education and unlock your full potential.
          </p>
          <div className="flex justify-center space-x-4 animate-fade-in-up delay-400">
            <Link
              href="/degree-programs"
              className="bg-[#D4A66A] text-[#2E0F33] hover:bg-[#E6C28F] px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition duration-300 transform hover:scale-105"
            >
              Explore Programs
            </Link>
            <Link
              href="register"
              className="border-2 border-white text-white hover:bg-[#D4A66A] hover:text-[#2E0F33] hover:border-[#D4A66A] px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition duration-300 transform hover:scale-105"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>
        <App />
      {/* Features Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#6F2870] mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-100 p-8 rounded-xl shadow-md text-center hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
              <div className="flex justify-center mb-4">
                <svg className="w-12 h-12 text-[#1F7A4D]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#6F2870]">Expert Faculty</h3>
              <p className="text-gray-700">Learn from leading experts and researchers in their respective fields.</p>
            </div>
            {/* Feature 2 */}
            <div className="bg-gray-100 p-8 rounded-xl shadow-md text-center hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
              <div className="flex justify-center mb-4">
                <svg className="w-12 h-12 text-[#1F7A4D]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#6F2870]">State-of-the-Art Facilities</h3>
              <p className="text-gray-700">Access modern labs, libraries, and learning spaces.</p>
            </div>
            {/* Feature 3 */}
            <div className="bg-gray-100 p-8 rounded-xl shadow-md text-center hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
              <div className="flex justify-center mb-4">
                <svg className="w-12 h-12 text-[#1F7A4D]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h-10a2 2 0 01-2-2V7a2 2 0 012-2h10a2 2 0 012 2v11a2 2 0 01-2 2z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14v4m-2-2h4"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-[#6F2870]">Career Opportunities</h3>
              <p className="text-gray-700">Prepare for successful careers with our strong industry connections.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-[linear-gradient(to_bottom,#2E0F33,#6F2870)] text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Begin Your Journey?</h2>
          <p className="text-lg sm:text-xl opacity-90 mb-8">
            Join our vibrant community of learners and innovators.
          </p>
          <a
            href="#"
            className="bg-[#D4A66A] text-[#2E0F33] hover:bg-[#E6C28F] px-10 py-4 rounded-full text-xl font-semibold shadow-lg transition duration-300 transform hover:scale-105"
          >
            Get Started Today
          </a>
        </div>
      </section>

    </div>
  );
};

export default Home;
