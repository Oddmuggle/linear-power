// components/Products.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Battery, Sun, Zap, Lock, Shield, Cable } from 'lucide-react';

const Products = () => {
  const products = [
    {
      icon: Battery,
      name: 'UPS Systems',
      image: 'https://picsum.photos/seed/ups/800/600',
      specs: '1kVA - 500kVA',
      description: 'Uninterruptible power supply systems for critical loads and backup power.',
      brands: ['Schneider Electric', 'Siemens', 'ABB'],
      applications: ['Data Centers', 'Hospitals', 'Industrial Plants', 'Commercial Buildings'],
      link: '/products/ups'
    },
    {
      icon: Sun,
      name: 'Solar Panels',
      image: 'https://picsum.photos/seed/solarpanels/800/600',
      specs: '100W - 600W',
      description: 'High-efficiency solar panels from leading manufacturers.',
      brands: ['Jinko Solar', 'Canadian Solar', 'Trina Solar'],
      applications: ['Residential', 'Commercial', 'Industrial', 'Utility Scale'],
      link: '/products/solar'
    },
    {
      icon: Zap,
      name: 'Generators',
      image: 'https://picsum.photos/seed/generators/800/600',
      specs: '5kVA - 2000kVA',
      description: 'Diesel, gas, and hybrid generators for backup and prime power.',
      brands: ['Cummins', 'Caterpillar', 'Kohler'],
      applications: ['Industrial', 'Commercial', 'Residential', 'Construction Sites'],
      link: '/products/generators'
    },
    {
      icon: Lock,
      name: 'Access Control',
      image: 'https://picsum.photos/seed/accesscontrol/800/600',
      specs: 'Biometric, RFID, Smart',
      description: 'Advanced access control systems for security and management.',
      brands: ['Hikvision', 'Dahua', 'ZKTeco'],
      applications: ['Corporate Offices', 'Residential', 'Government', 'Educational'],
      link: '/products/access-control'
    },
    {
      icon: Shield,
      name: 'Security Systems',
      image: 'https://picsum.photos/seed/security/800/600',
      specs: 'CCTV, Alarms, Monitoring',
      description: 'Comprehensive security systems for residential and commercial properties.',
      brands: ['Hikvision', 'Dahua', 'Axis Communications'],
      applications: ['Office Buildings', 'Warehouses', 'Retail', 'Homes'],
      link: '/products/security'
    },
    {
      icon: Cable,
      name: 'Structured Cabling',
      image: 'https://picsum.photos/seed/cabling/800/600',
      specs: 'Cat6, Fiber, Networks',
      description: 'Professional structured cabling for data and voice networks.',
      brands: ['CommScope', 'Belden', 'Siemon'],
      applications: ['Corporate Networks', 'Data Centers', 'Educational', 'Healthcare'],
      link: '/products/cabling'
    }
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                to={item.link}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-2 border border-gray-100"
              >
                <div className="h-52 overflow-hidden relative">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/seed/product${idx}/800/600`;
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
                  <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.brands.slice(0, 3).map((brand, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        {brand}
                      </span>
                    ))}
                    {item.brands.length > 3 && (
                      <span className="text-xs text-gray-400">+{item.brands.length - 3}</span>
                    )}
                  </div>
                  <span className="inline-block text-[#006D77] font-medium text-sm group-hover:gap-1 transition-all">
                    View Details →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;