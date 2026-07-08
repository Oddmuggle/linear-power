// components/Header.js
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

const Header = ({ scrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { 
      name: 'Solutions', 
      path: '/solutions',
      dropdown: [
        { name: 'LV Systems', path: '/solutions/lv' },
        { name: 'Solar Energy', path: '/solutions/solar' },
        { name: 'MV Systems', path: '/solutions/mv' },
        { name: 'VFD Drives', path: '/solutions/vfd' },
        { name: 'MCC Panels', path: '/solutions/mcc' }
      ]
    },
    { name: 'Products', path: '/products' },
    { name: 'Projects', path: '/projects' }
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-white/95 header-blur shadow-lg py-1' 
        : 'bg-white shadow-sm py-2'
    }`}>
      <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center">
        <a href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <img 
              src="/images/logo/logo-header.png" 
              alt="Linear Power Systems Ltd" 
              className={`h-10 md:h-12 lg:h-14 w-auto object-contain transition-all duration-300 ${
                scrolled ? 'scale-95' : 'scale-100'
              }`}
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
                const parent = e.target.parentElement;
                const fallback = document.createElement('div');
                fallback.className = `w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-[#006D77] to-[#008B8B] rounded-xl flex items-center justify-center shadow-lg transition-all ${
                  scrolled ? 'scale-95' : 'scale-100'
                }`;
                fallback.innerHTML = '<span class="text-white font-extrabold text-lg md:text-xl">LPS</span>';
                parent.appendChild(fallback);
              }}
            />
          </div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-gray-900 text-xs md:text-sm lg:text-base leading-tight tracking-tight">
              Linear Power
              <span className="block text-[#006D77] text-[8px] md:text-[10px] lg:text-xs font-semibold tracking-widest uppercase">
                Systems Ltd
              </span>
            </h1>
          </div>
        </a>

        <nav className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              {link.dropdown ? (
                <button
                  className="nav-link text-gray-700 hover:text-[#006D77] px-4 py-2 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium"
                  onMouseEnter={() => setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {link.name}
                  <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180" />
                </button>
              ) : (
                <a
                  href={link.path}
                  className="nav-link text-gray-700 hover:text-[#006D77] px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                >
                  {link.name}
                </a>
              )}
              
              {link.dropdown && (
                <div 
                  className={`absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 ${
                    activeDropdown === link.name 
                      ? 'opacity-100 visible translate-y-0' 
                      : 'opacity-0 invisible -translate-y-2'
                  }`}
                  onMouseEnter={() => setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {link.dropdown.map((item) => (
                    <a
                      key={item.name}
                      href={item.path}
                      className="block px-5 py-3 text-sm text-gray-700 hover:bg-[#006D77]/5 hover:text-[#006D77] transition-colors border-b border-gray-50 last:border-0"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          
          <a
            href="/contact"
            className="ml-4 bg-[#006D77] text-white px-5 py-2 rounded-full hover:bg-[#00555C] transition-all shadow-md hover:shadow-lg text-sm font-semibold flex items-center gap-2"
          >
            <Phone size={15} />
            Contact
          </a>
        </nav>

        <button
          className="lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} className="text-gray-700" /> : <Menu size={24} className="text-gray-700" />}
        </button>
      </div>

      <div className={`lg:hidden transition-all duration-400 overflow-hidden ${
        isMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <nav className="bg-white border-t border-gray-100 py-4 px-6 shadow-xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.dropdown ? (
                  <>
                    <div className="text-gray-700 font-medium py-3 px-2 flex items-center justify-between">
                      {link.name}
                      <ChevronDown size={18} />
                    </div>
                    <div className="ml-4 space-y-1 border-l-2 border-[#006D77]/20 pl-4">
                      {link.dropdown.map((item) => (
                        <a
                          key={item.name}
                          href={item.path}
                          className="block text-gray-600 hover:text-[#006D77] py-2 px-2 hover:bg-gray-50 rounded-lg transition-colors text-sm"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </>
                ) : (
                  <a
                    href={link.path}
                    className="text-gray-700 hover:text-[#006D77] font-medium py-3 px-2 hover:bg-gray-50 rounded-lg transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                )}
              </div>
            ))}
            <a
              href="/contact"
              className="bg-[#006D77] text-white px-6 py-3 rounded-xl text-center font-semibold mt-2 hover:bg-[#00555C] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;