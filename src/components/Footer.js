import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Solar', path: '/solar' },
    { name: 'Contact', path: '/contact' }
  ];

  const productLinks = [
    { name: 'UPS Systems', path: '/products/ups' },
    { name: 'Solar Panels', path: '/products/solar' },
    { name: 'Generators', path: '/products/generators' },
    { name: 'Access Control', path: '/products/access-control' },
    { name: 'Security Systems', path: '/products/security' },
    { name: 'Structured Cabling', path: '/products/cabling' },
    { name: 'PME Meters', path: '/products/pme' }
  ];

  const businessUnits = [
    { name: 'LV Systems', path: '/solutions/lv' },
    { name: 'Solar Energy', path: '/solutions/solar' },
    { name: 'MV Systems', path: '/solutions/mv' },
    { name: 'VFD Drives', path: '/solutions/vfd' },
    { name: 'MCC Panels', path: '/solutions/mcc' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 pt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800">

          {/* Company Info - BIGGER LOGO */}
          <div className="lg:col-span-1">
            <a href="/" className="inline-block">
              <img 
                src="/images/logo/logo-footer.png" 
                alt="Linear Power Systems Ltd" 
                className="h-24 md:h-28 lg:h-32 w-auto object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  const parent = e.target.parentElement;
                  const fallback = document.createElement('div');
                  fallback.className = 'w-28 h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 bg-gradient-to-br from-[#006D77] to-[#008B8B] rounded-2xl flex items-center justify-center shadow-lg';
                  fallback.innerHTML = '<span class="text-white font-extrabold text-4xl md:text-5xl">LPS</span>';
                  parent.appendChild(fallback);
                }}
              />
            </a>
            <p className="text-sm leading-relaxed max-w-xs text-gray-400 mt-4">
              Engineering electrical excellence for reliable, compliant and
              future-ready power systems across Kenya and East Africa.
            </p>
            
            <div className="flex gap-3 mt-4">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-gray-800 hover:bg-[#006D77] flex items-center justify-center transition-colors"
                  >
                    <Icon size={18} className="text-gray-400 hover:text-white transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Business Units */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-base">
              Business Units
            </h4>
            <ul className="space-y-2.5">
              {businessUnits.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.path}
                    className="hover:text-[#2F9ED9] transition text-sm text-gray-400 hover:text-white"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-base">
              Products
            </h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="hover:text-[#2F9ED9] transition text-sm text-gray-400 hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-base">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="hover:text-[#2F9ED9] transition text-sm text-gray-400 hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-base">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:info@linearpowersystems.co.ke"
                  className="hover:text-[#2F9ED9] transition flex items-center gap-2 text-gray-400 hover:text-white"
                >
                  <Mail size={16} className="text-[#2F9ED9]" />
                  info@linearpowersystems.co.ke
                </a>
              </li>
              <li>
                <a
                  href="tel:+254707726091"
                  className="hover:text-[#2F9ED9] transition flex items-center gap-2 text-gray-400 hover:text-white"
                >
                  <Phone size={16} className="text-[#2F9ED9]" />
                  +254 707 726 091
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin size={16} className="text-[#2F9ED9] flex-shrink-0 mt-0.5" />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Linear Power Systems Ltd. All rights reserved.</p>
          <a
            href="https://linearpowersystems.co.ke"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono mt-2 sm:mt-0 hover:text-[#2F9ED9] transition text-gray-500 hover:text-white"
          >
            linearpowersystems.co.ke
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;