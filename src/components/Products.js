import React from 'react';
import { ChevronRight, Check, Battery, Zap, Sun, Lock, Shield, Cable, Activity } from 'lucide-react';

const Products = () => {
  const products = [
    {
      icon: Battery,
      name: 'UPS Systems',
      image: '/images/products/ups-systems.jpg',
      specs: '1kVA - 500kVA',
      description: 'Uninterruptible power supply systems for critical loads and backup power.',
      link: '/products/ups'
    },
    {
      icon: Sun,
      name: 'Solar Panels',
      image: '/images/products/solar-panels.jpg',
      specs: '100W - 600W',
      description: 'High-efficiency solar panels from leading manufacturers.',
      link: '/products/solar'
    },
    {
      icon: Zap,
      name: 'Generators',
      image: '/images/products/generators.jpg',
      specs: '5kVA - 2000kVA',
      description: 'Diesel, gas, and hybrid generators for backup and prime power.',
      link: '/products/generators'
    },
    {
      icon: Lock,
      name: 'Access Control',
      image: '/images/products/access-control.jpg',
      specs: 'Biometric, RFID, Smart',
      description: 'Advanced access control systems for security and management.',
      link: '/products/access-control'
    },
    {
      icon: Shield,
      name: 'Security Systems',
      image: '/images/products/security-systems.jpg',
      specs: 'CCTV, Alarms, Monitoring',
      description: 'Comprehensive security systems for residential and commercial properties.',
      link: '/products/security'
    },
    {
      icon: Cable,
      name: 'Structured Cabling',
      image: '/images/products/structured-cabling.jpg',
      specs: 'Cat6, Fiber, Networks',
      description: 'Professional structured cabling for data and voice networks.',
      link: '/products/cabling'
    },
    {
      icon: Activity,
      name: 'PME Meters',
      image: '/images/products/pme-meters.jpg',
      specs: '1-Phase, 3-Phase',
      description: 'Power monitoring and energy management systems.',
      link: '/products/pme'
    }
  ];

  const brands = [
    { name: 'Jinko Solar', logo: '/images/brands/jinko-solar.jpg' },
    { name: 'Canadian Solar', logo: '/images/brands/canadian-solar.jpg' },
    { name: 'Trina Solar', logo: '/images/brands/trina-solar.jpg' },
    { name: 'Schneider Electric', logo: '/images/brands/schneider-electric.jpg' },
    { name: 'Siemens', logo: '/images/brands/siemens.jpg' },
    { name: 'ABB', logo: '/images/brands/abb.jpg' },
    { name: 'Himel', logo: '/images/brands/himel.jpg' },
    { name: 'N C&L', logo: '/images/brands/nc-l.jpg' },
    { name: 'Danfoss', logo: '/images/brands/danfoss.jpg' }
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#006D77] font-semibold text-sm uppercase tracking-wider inline-block bg-[#006D77]/10 px-4 py-1.5 rounded-full">
            Our Products
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
            Quality Electrical Solutions
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Premium products from leading manufacturers for all your electrical needs.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {products.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={idx}
                href={item.link}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-2 border border-gray-100"
              >
                <div className="h-52 overflow-hidden relative">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/seed/${item.name.toLowerCase().replace(/ /g, '')}/800/600`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-2.5 rounded-xl">
                    <Icon className="w-5 h-5 text-[#006D77]" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-white/80 text-xs block mb-1">{item.specs}</span>
                    <span className="text-white font-bold text-lg block">{item.name}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 text-sm">{item.description}</p>
                  <span className="inline-block mt-3 text-[#006D77] font-medium text-sm group-hover:gap-1 transition-all">
                    View Details →
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Brands Section */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Our Trusted Brands
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {brands.map((brand, idx) => (
              <div key={idx} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 flex flex-col items-center justify-center">
                <img 
                  src={brand.logo}
                  alt={brand.name}
                  className="h-12 w-auto object-contain mb-2"
                  onError={(e) => {
                    e.target.src = `https://picsum.photos/seed/${brand.name.toLowerCase().replace(/ /g, '')}/200/100`;
                  }}
                />
                <p className="text-xs text-gray-500 text-center">{brand.name}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            Authorized distributors and partners of leading electrical brands
          </p>
        </div>
      </div>
    </section>
  );
};

export default Products;