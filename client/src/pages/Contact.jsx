import React, { useState } from 'react';
// In a real Next.js app, you would install these with: npm install lucide-react
// For this example, we'll use placeholder SVGs.
// PASTE the `src` link from Google Maps > Share > Embed a map > Copy HTML here.
// While this is empty, a "View on Google Maps" card is shown instead of the iframe.
const MAP_EMBED_SRC = '';
const MAP_LINK = 'https://www.google.com/maps/place/NCBA%26E+FLC/@31.529385,74.3346464,19z/data=!4m14!1m7!3m6!1s0x3919045f0de514f7:0x225ffefa1e47f17!2sNational+College+of+Business+Administration+%26+Economics+(NCBA%26E)+Alhamra+University+Main+Campus!8m2!3d31.5156711!4d74.3395709!16s%2Fg%2F1jglyhpkn!3m5!1s0x39190551053abab9:0x23a8cbb22a0699d7!8m2!3d31.5297494!4d74.335207!16s%2Fg%2F11lgm0xcsl?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D';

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
// Component: Contact Us Page
const ContactUs = () => {
    const [formStatus, setFormStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('sending');
        // Simulate a network request
        setTimeout(() => {
            setFormStatus('success');
            e.target.reset();
             setTimeout(() => setFormStatus(''), 3000);
        }, 2000);
    };

  return (
    <div className="bg-gray-50 font-sans text-gray-800">
      <header className="bg-[linear-gradient(to_bottom,#2E0F33,#6F2870)] text-white py-12 border-b-4 border-[#D4A66A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
          <p className="mt-2 text-lg text-[#D4A66A]">We're here to help. Reach out to us anytime.</p>
        </div>
      </header>
      
      <main className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* --- Contact Form --- */}
            <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="first-name" className="block text-sm font-medium text-gray-700">First Name</label>
                    <input type="text" name="first-name" id="first-name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#B07A2E] focus:border-[#B07A2E]" />
                  </div>
                  <div>
                    <label htmlFor="last-name" className="block text-sm font-medium text-gray-700">Last Name</label>
                    <input type="text" name="last-name" id="last-name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#B07A2E] focus:border-[#B07A2E]" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                  <input type="email" name="email" id="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#B07A2E] focus:border-[#B07A2E]" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                  <textarea id="message" name="message" rows="4" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#B07A2E] focus:border-[#B07A2E]"></textarea>
                </div>
                <div>
                  <button type="submit" disabled={formStatus === 'sending'} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#1F7A4D] hover:bg-[#17603B] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#B07A2E] disabled:bg-[#2E0F33]">
                    {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
                 {formStatus === 'success' && (
                    <div className="text-center p-3 rounded-md bg-[#E8F5EE] text-[#17603B]">
                        Message sent successfully! We'll get back to you soon.
                    </div>
                )}
              </form>
            </div>

            {/* --- Contact Info & Map --- */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                <div className="space-y-4 text-gray-600">
                  <div className="flex items-start">
                    <icons.MapPin className="flex-shrink-0 h-6 w-6 text-[#1F7A4D] mt-1" />
                    <p className="ml-3">173 Major General Sarfaraz Khan road, Shadman 2 Shadman,<br/> Lahore, 54000, Pakistan</p>
                  </div>
                  <div className="flex items-center">
                    <icons.Phone className="flex-shrink-0 h-6 w-6 text-[#1F7A4D]" />
                    <p className="ml-3">+923255553557</p>
                  </div>
                  <div className="flex items-center">
                    <icons.Mail className="flex-shrink-0 h-6 w-6 text-[#1F7A4D]" />
                    <p className="ml-3">info.flc@ncbae.edu.pk</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                 {MAP_EMBED_SRC ? (
                 <iframe
                    src={MAP_EMBED_SRC}
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="University Location Map"
                  ></iframe>
                 ) : (
                  <div className="h-[250px] flex flex-col items-center justify-center gap-3 bg-[#F6EDF6] text-center px-4">
                    <icons.MapPin className="h-10 w-10 text-[#1F7A4D]" />
                    <p className="font-semibold text-[#4A1A4D]">NCBA&amp;E Alhamra University Main Campus</p>
                    <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="px-5 py-2 rounded-lg bg-[#1F7A4D] hover:bg-[#17603B] text-white text-sm font-semibold transition">View on Google Maps</a>
                  </div>
                 )}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactUs