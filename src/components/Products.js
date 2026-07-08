// components/Products.js
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Battery, Sun, Zap, Lock, Shield, Cable, Activity } from 'lucide-react';

const Products = () => {
  const products = [
    {
      icon: Battery,
      name: 'UPS Systems',
      image: '/images/products/ups-systems.jpg',
      specs: '1kVA - 500kVA',
      description: 'Uninterruptible power supply systems for critical loads and backup power.',
      brands: ['Schneider Electric', 'Siemens', 'ABB'],
      applications: ['Data Centers', 'Hospitals', 'Industrial Plants', 'Commercial Buildings'],
      link: '/products/ups'
    },
    {
      icon: Sun,
      name: 'Solar Panels',
      image: '/images/products/solar-panels.jpg',
      specs: '100W - 600W',
      description: 'High-efficiency solar panels from leading manufacturers.',
      brands: ['Jinko Solar', 'Canadian Solar', 'Trina Solar'],
      applications: ['Residential', 'Commercial', 'Industrial', 'Utility Scale'],
      link: '/products/solar'
    },
    {
      icon: Zap,
      name: 'Generators',
      image: '/images/products/generators.jpg',
      specs: '5kVA - 2000kVA',
      description: 'Diesel, gas, and hybrid generators for backup and prime power.',
      brands: ['Cummins', 'Caterpillar', 'Kohler'],
      applications: ['Industrial', 'Commercial', 'Residential', 'Construction Sites'],
      link: '/products/generators'
    },
    {
      icon: Lock,
      name: 'Access Control',
      image: '/images/products/access-control.jpg',
      specs: 'Biometric, RFID, Smart',
      description: 'Advanced access control systems for security and management.',
      brands: ['Hikvision', 'Dahua', 'ZKTeco'],
      applications: ['Corporate Offices', 'Residential', 'Government', 'Educational'],
      link: '/products/access-control'
    },
    {
      icon: Shield,
      name: 'Security Systems',
      image: '/images/products/security-systems.jpg',
      specs: 'CCTV, Alarms, Monitoring',
      description: 'Comprehensive security systems for residential and commercial properties.',
      brands: ['Hikvision', 'Dahua', 'Axis Communications'],
      applications: ['Office Buildings', 'Warehouses', 'Retail', 'Homes'],
      link: '/products/security'
    },
    {
      icon: Cable,
      name: 'Structured Cabling',
      image: '/images/products/structured-cabling.jpg',
      specs: 'Cat6, Fiber, Networks',
      description: 'Professional structured cabling for data and voice networks.',
      brands: ['CommScope', 'Belden', 'Siemon'],
      applications: ['Corporate Networks', 'Data Centers', 'Educational', 'Healthcare'],
      link: '/products/cabling'
    },
    {
      icon: Activity,
      name: 'PME Meters',
      image: '/images/products/pme-meters.jpg',
      specs: '1-Phase, 3-Phase',
      description: 'Power monitoring and energy management systems.',
      brands: ['Schneider Electric', 'Siemens', 'ABB'],
      applications: ['Industrial Facilities', 'Commercial Buildings', 'Utilities'],
      link: '/products/pme'
    }
  ];

  return (
    <section id="products" className="py-12 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-[#006D77] font-semibold text-xs uppercase tracking-wider inline-block bg-[#006D77]/10 px-3 py-1 rounded-full">
            Our Products
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-3">
            Quality Electrical Solutions
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto text-sm">
            Premium products from leading manufacturers for all your electrical needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                to={item.link}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100"
              >
                <div className="h-44 overflow-hidden relative">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/seed/product${idx}/800/600`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm p-2 rounded-lg">
                    <Icon className="w-4 h-4 text-[#006D77]" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <span className="text-white/70 text-[10px] block mb-0.5">{item.specs}</span>
                    <span className="text-white font-bold text-base block">{item.name}</span>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-gray-600 text-xs mb-2">{item.description}</p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {item.brands.slice(0, 3).map((brand, i) => (
                      <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        {brand}
                      </span>
                    ))}
                    {item.brands.length > 3 && (
                      <span className="text-[10px] text-gray-400">+{item.brands.length - 3}</span>
                    )}
                  </div>
                  <span className="inline-block text-[#006D77] font-medium text-xs group-hover:gap-1 transition-all">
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