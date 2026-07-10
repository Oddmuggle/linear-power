// pages/Solutions.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Settings, Gauge, Sun, Shield, ChevronRight, MapPin, Award, Users, TrendingUp, Cpu, Battery } from 'lucide-react';
import BrandsCarousel from '../components/BrandsCarousel';

const Solutions = () => {
  const businessUnits = [
    {
      icon: Settings,
      title: 'LV Systems',
      slug: 'lv',
      desc: 'Low voltage distribution, VFDs, and MCC panels for commercial and industrial applications.',
      image: '/images/solutions/lv-panel-building.jpg',
      specs: '415V, VFDs, MCCs',
      brands: ['Schneider Electric', 'Siemens', 'ABB', 'Danfoss', 'Himel'],
      applications: ['Commercial Buildings', 'Industrial Plants', 'Pump Stations', 'HVAC Systems'],
      features: ['VFD Installation', 'MCC Panels', 'Distribution Boards', 'Motor Control']
    },
    {
      icon: Zap,
      title: 'MV Systems',
      slug: 'mv',
      desc: 'Medium voltage switchgear and protection systems for industrial and utility applications.',
      image: '/images/solutions/mv-switchgear.jpg',
      specs: '11kV, 33kV',
      brands: ['ABB', 'Siemens', 'Schneider Electric'],
      applications: ['Substations', 'Industrial Plants', 'Utilities', 'Mining Operations'],
      features: ['Switchgear', 'Protection Relays', 'Substation Automation', 'SCADA Integration']
    },
    {
      icon: Sun,
      title: 'Solar Energy',
      slug: 'solar',
      desc: 'Complete solar solutions including PV systems, storage, and hybrid installations for residential and commercial use.',
      image: '/images/solutions/solar-installation.jpg',
      specs: '1kW - 1MW+',
      brands: ['Jinko Solar', 'Canadian Solar', 'Trina Solar', 'Schneider Electric'],
      applications: ['Residential Homes', 'Commercial Buildings', 'Industrial Facilities', 'Remote Communities'],
      features: ['Grid-Tied Systems', 'Off-Grid Systems', 'Hybrid Systems', 'Battery Storage']
    },
    {
      icon: Battery,
      title: 'Digital Energy',
      slug: 'digital-energy',
      desc: 'Smart energy monitoring, PME meters, and digital solutions for efficient power management.',
      image: '/images/solutions/digital-energy.jpg',
      specs: 'Smart Monitoring',
      brands: ['Schneider Electric', 'Siemens', 'ABB'],
      applications: ['Commercial Buildings', 'Industrial Facilities', 'Data Centers', 'Utilities'],
      features: ['Power Monitoring', 'PME Meters', 'Energy Management', 'IoT Solutions']
    },
    {
      icon: Cpu,
      title: 'Industrial Automation',
      slug: 'automation',
      desc: 'PLC, SCADA, and control systems for complete industrial automation and process control.',
      image: '/images/solutions/automation.jpg',
      specs: 'PLC, SCADA, Control',
      brands: ['Siemens', 'Schneider Electric', 'ABB', 'Rockwell Automation'],
      applications: ['Manufacturing', 'Water Treatment', 'Oil & Gas', 'Food Processing'],
      features: ['PLC Programming', 'SCADA Systems', 'Process Control', 'HMI Solutions']
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Our Solutions</h1>
          <p className="text-lg text-white/80 mt-2 max-w-2xl mx-auto">
            Comprehensive electrical engineering solutions across LV, MV, Solar, Digital Energy, and Industrial Automation
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessUnits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = `https://picsum.photos/seed/solution${idx}/800/600`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm p-2 rounded-lg shadow">
                      <Icon className="w-5 h-5 text-[#006D77]" />
                    </div>
                    
                    <div className="absolute top-3 right-3 bg-[#006D77] text-white px-2 py-1 rounded-full text-xs font-medium">
                      {item.specs}
                    </div>

                    <div className="absolute bottom-3 left-3 flex items-center text-white/80 text-xs">
                      <MapPin size={12} className="mr-1" />
                      Kenya & East Africa
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">{item.desc}</p>
                    
                    {/* Brands */}
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Brands</p>
                      <div className="flex flex-wrap gap-1">
                        {item.brands.slice(0, 3).map((brand, i) => (
                          <span key={i} className="text-xs bg-[#006D77]/10 text-[#006D77] px-2 py-0.5 rounded-full">
                            {brand}
                          </span>
                        ))}
                        {item.brands.length > 3 && (
                          <span className="text-xs text-gray-400">+{item.brands.length - 3}</span>
                        )}
                      </div>
                    </div>

                    {/* Applications */}
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Applications</p>
                      <div className="flex flex-wrap gap-1">
                        {item.applications.slice(0, 2).map((app, i) => (
                          <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                            {app}
                          </span>
                        ))}
                        {item.applications.length > 2 && (
                          <span className="text-xs text-gray-400">+{item.applications.length - 2}</span>
                        )}
                      </div>
                    </div>
                    
                    <Link 
                      to={`/solutions/${item.slug}`} 
                      className="inline-flex items-center text-[#006D77] font-medium text-sm hover:gap-1 transition-all"
                    >
                      Learn more 
                      <ChevronRight size={14} className="ml-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brands Carousel */}
      <BrandsCarousel />

      {/* Why Choose Us */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Why Choose Linear Power Systems</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <Award className="w-10 h-10 text-[#006D77] mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Quality Focused</h3>
              <p className="text-gray-600 text-sm">Committed to delivering high-quality electrical solutions</p>
            </div>
            <div className="text-center">
              <Users className="w-10 h-10 text-[#006D77] mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Expert Team</h3>
              <p className="text-gray-600 text-sm">Skilled engineers and technicians</p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-10 h-10 text-[#006D77] mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Innovation Driven</h3>
              <p className="text-gray-600 text-sm">Embracing new technologies for better solutions</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;