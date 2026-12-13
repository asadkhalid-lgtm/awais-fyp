import React, { useState } from 'react';
// In a real Next.js app, you would install these with: npm install lucide-react
// For this example, we'll use placeholder SVGs.
const icons = {
  Building2: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>,
  BookOpen: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  Target: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  Eye: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>,
  Users: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Phone: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  Mail: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  MapPin: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
};

// Component: About Us Page
const AboutUs = () => {
  const leadership = [
    { name: 'Dr. Arfan ', title: 'President & Vice-Chancellor', imageUrl: '/download.png' },
    { name: 'Dr. Shahmeer Hassan', title: 'Provost & VP Academic', imageUrl: '/download.png' },
    { name: 'Ms. Laraib', title: 'VP Finance & Administration', imageUrl: '/download.png' },
  ];

  return (
    <div className="bg-gray-50 font-sans text-gray-800">
      {/* --- Hero Section --- */}
      <header className="relative bg-cover bg-center h-[50vh] text-white bg-[#2E0F33]" >
        <div className="absolute inset-0 bg-[#2E0F33]/65 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight">About Our University</h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl">Fostering knowledge, innovation, and leadership for a better world.</p>
          </div>
        </div>
      </header>

      <main className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* --- Mission & Vision Section --- */}
          <section className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center text-[#B07A2E] mb-4">
                <icons.Target />
                <h2 className="ml-3 text-2xl font-semibold">Our Mission</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To advance learning and knowledge through teaching and research, and to discover, communicate, and preserve knowledge for the benefit of the global community. We are committed to academic excellence and to providing an environment where students can achieve their full potential.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center text-[#B07A2E] mb-4">
                <icons.Eye />
                <h2 className="ml-3 text-2xl font-semibold">Our Vision</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To be a leading global university, recognized for our transformative impact on society through continuous innovation in education, research, creativity, and entrepreneurship. We aspire to create a more sustainable and equitable future for all.
              </p>
            </div>
          </section>

          {/* --- History Section --- */}
          <section className="flex flex-col lg:flex-row items-center gap-12 mb-20">
            <div className="lg:w-1/2">
              <div className="flex items-center text-[#B07A2E] mb-4">
                <icons.BookOpen />
                <h2 className="ml-3 text-3xl font-bold">A Legacy of Excellence</h2>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 1887, our university has grown from a small college into a world-renowned institution. For over a century, we have been at the forefront of discovery, pushing the boundaries of knowledge and preparing generations of leaders.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our history is marked by significant milestones, from pioneering research in medicine to developing groundbreaking technologies. We honor our past while embracing the future, continuing our commitment to innovation and academic rigor.
              </p>
            </div>
            <div className="lg:w-1/2">
              <img src="/ncbae.jpg" alt="Historic university building" className="rounded-lg shadow-lg w-full h-auto object-cover" />
            </div>
          </section>

          {/* --- Leadership Section --- */}
          <section>
            <div className="text-center mb-12">
              <div className="flex items-center justify-center text-[#B07A2E] mb-4">
                  <icons.Users />
                  <h2 className="ml-3 text-3xl font-bold">Our Leadership</h2>
              </div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Meet the dedicated team guiding our university towards a bright future.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {leadership.map((person) => (
                <div key={person.name} className="text-center bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                  <img className="w-32 h-32 mx-auto rounded-full mb-4 object-cover" src={person.imageUrl} alt={person.name} />
                  <h3 className="text-xl font-semibold text-gray-900">{person.name}</h3>
                  <p className="text-[#9A6A1F] font-medium">{person.title}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};
export default AboutUs