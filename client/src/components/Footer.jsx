import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    
      <footer className="bg-[#2E0F33] text-gray-200 py-10 border-t-4 border-[#D4A66A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">EduConnect</h3>
            <p className="text-sm">
              Empowering the next generation through quality education and innovative learning experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-[#D4A66A] mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="hover:text-[#D4A66A] transition duration-300">About Us</a></li>
              <li><a href="/degree-programs" className="hover:text-[#D4A66A] transition duration-300">Programs</a></li>
              <li><a href="/register" className="hover:text-[#D4A66A] transition duration-300">Admissions</a></li>
              <li><a href="/contact" className="hover:text-[#D4A66A] transition duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-[#D4A66A] mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: info.flc@ncbae.edu.pk</li>
              <li>Phone: +92 325 5553557</li>
              <li>Address: 173 Major General Sarfaraz Khan road, Shadman 2 Shadman, Lahore, 54000, Pakistan</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-gray-300 text-xs mt-8 border-t border-[#D4A66A]/40 pt-6">
          <p>&copy; 2025 EduConnect. All rights reserved.</p>
        </div>
      </footer> 
  );
}
