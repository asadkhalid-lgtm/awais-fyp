import { Link } from 'react-router-dom';
import { useState } from 'react';
const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null); // State for dropdown menus
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // State for mobile menu

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-[#2E0F33] border-b-2 border-[#D4A66A] shadow-md relative z-50"> {/* Added z-50 for dropdowns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center"> {/* Added items-center */}
          {/* Logo / Brand */}
          <div className="min-w-0 flex-1 sm:flex-none flex items-center">
            {/* Replaced Link with a tag */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3 text-xs sm:text-base font-bold leading-tight text-white hover:text-[#D4A66A] transition duration-300">
            <img               src="/logo.png"
              alt="NCBA&E Logo"
              className="h-10 sm:h-11 w-auto shrink-0"
            />
            <span>National College Of Business Administration and Economics</span>
          </Link>
          </div>

          {/* Main Nav Links (Desktop) */}
          <div className="hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8 items-center">
            {/* Replaced Link with a tag */}
            <Link to="/" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-white hover:border-[#D4A66A] hover:text-[#D4A66A] font-medium transition duration-300 transform hover:scale-105">
              Home
            </Link>

            {/* Replaced Link with a tag */}
            <Link to="/contact" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-white hover:border-[#D4A66A] hover:text-[#D4A66A] font-medium transition duration-300 transform hover:scale-105">
              Contact
            </Link>
            {/* Replaced Link with a tag */}
            <Link to="/about" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-white hover:border-[#D4A66A] hover:text-[#D4A66A] font-medium transition duration-300 transform hover:scale-105">
              About
            </Link>
            {/* Replaced Link with a tag */}
            <Link to="/degree-programs" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-white hover:border-[#D4A66A] hover:text-[#D4A66A] font-medium transition duration-300 transform hover:scale-105">
              Degree Programs
            </Link>


            {/* Admission Dropdown */}
            <div className="relative">
              <button
                onClick={() => toggleMenu('admission')}
                className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-white hover:border-[#D4A66A] hover:text-[#D4A66A] font-medium focus:outline-none transition duration-300 transform hover:scale-105"
              >
                Admission
                <svg
                  className={`ml-1 h-4 w-4 transform transition-transform duration-300 ${openMenu === 'admission' ? 'rotate-180' : ''}`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openMenu === 'admission' && (
                <div className="absolute right-0 mt-2 w-48 bg-[#240A28] shadow-lg rounded-md py-1 z-20 origin-top-right animate-fade-in-down">
                  {/* Replaced Link with a tag */}
                  <Link to="/register" className="block px-4 py-2 text-white hover:bg-[#6F2870] hover:text-[#D4A66A] transition duration-300 rounded-md mx-1 my-0.5">Fall 2027</Link>
                  {/* Replaced Link with a tag */}
                  <Link to="/rules-and-regulations" className="block px-4 py-2 text-white hover:bg-[#6F2870] hover:text-[#D4A66A] transition duration-300 rounded-md mx-1 my-0.5">Rules & Regulations</Link>
                </div>
              )}
            </div>
            <Link to="/sign-in" className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-white hover:border-[#D4A66A] hover:text-[#D4A66A] font-medium transition duration-300 transform hover:scale-105">
              Sign In
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden ml-2 shrink-0">
            <button
              onClick={toggleMobileMenu}
              className="p-2 inline-flex items-center justify-center rounded-md text-gray-400 hover:text-white hover:bg-[#4A1A4D] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition duration-300"
            >
              <span className="sr-only">Open main menu</span>
              {/* Heroicon menu icon */}
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (Responsive) */}
      {isMobileMenuOpen && (
        <div className="sm:hidden bg-[#2E0F33] pb-3 space-y-1 animate-fade-in-down">
          {/* Replaced Link with a tag */}
          <Link to="/" className="block px-4 py-2 text-base font-medium text-white hover:bg-[#4A1A4D] hover:text-[#D4A66A] transition duration-300">Home</Link>
          {/* Replaced Link with a tag */}
          <Link to="/contact" className="block px-4 py-2 text-base font-medium text-white hover:bg-[#4A1A4D] hover:text-[#D4A66A] transition duration-300">Contact</Link>
          {/* Replaced Link with a tag */}
          <Link to="/about" className="block px-4 py-2 text-base font-medium text-white hover:bg-[#4A1A4D] hover:text-[#D4A66A] transition duration-300">About</Link>
          {/* Replaced Link with a tag */}
          <Link to="/degree-programs" className="block px-4 py-2 text-base font-medium text-white hover:bg-[#4A1A4D] hover:text-[#D4A66A] transition duration-300">Degree Programs</Link>
          <Link to="/sign-in" className="block px-4 py-2 text-base font-medium text-white hover:bg-[#4A1A4D] hover:text-[#D4A66A] transition duration-300">Sign In</Link>
          
          {/* Mobile Admission Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleMenu('admission')}
              className="w-full text-left px-4 py-2 text-base font-medium text-white hover:bg-[#4A1A4D] hover:text-[#D4A66A] transition duration-300 flex justify-between items-center"
            >
              Admission
              <svg
                className={`ml-1 h-4 w-4 transform transition-transform duration-300 ${openMenu === 'admission' ? 'rotate-180' : ''}`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openMenu === 'admission' && (
              <div className="pl-8 pt-1 pb-2 space-y-1 animate-fade-in-down">
                {/* Replaced Link with a tag */}
                <Link to="/register" className="block px-4 py-2 text-sm text-white hover:bg-[#6F2870] hover:text-[#D4A66A] transition duration-300 rounded-md mx-1 my-0.5">Fall 2027</Link>
                {/* Replaced Link with a tag */}
                <Link to="/rules-and-regulations" className="block px-4 py-2 text-sm text-white hover:bg-[#6F2870] hover:text-[#D4A66A] transition duration-300 rounded-md mx-1 my-0.5">Rules & Regulations</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
export default Navbar
