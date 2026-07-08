// pages/Solutions.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Settings, Gauge, Sun, Shield, ChevronRight, MapPin, Award, Users, TrendingUp } from 'lucide-react';
import BrandsCarousel from '../components/BrandsCarousel';

const Solutions = () => {
  const businessUnits = [
    {
      icon: Settings,
      title: 'LV Systems',
      slug: 'lv',
      desc: 'Low voltage distribution, panel building, and switchgear solutions for commercial and industrial applications.',
      image: '/images/solutions/lv-panel-building.jpg',
      specs: '415V, Distribution Boards',
      brands: ['Schneider Electric', 'Siemens', 'ABB', 'Himel'],
      applications: ['Commercial Buildings', 'Industrial Plants', 'Residential Complexes', 'Data Centers'],
      features: ['Custom Panel Building', 'Distribution Boards', 'LV Switchgear', 'Protection Systems']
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
      icon: Gauge,
      title: 'VFD Drives',
      slug: 'vfd',
      desc: 'Variable Frequency Drive installation, programming, and commissioning for optimal motor control.',
      image: '/images/solutions/vfd-installation.jpg',
      specs: '0.75kW - 500kW',
      brands: ['Danfoss', 'ABB', 'Siemens', 'Schneider Electric'],
      applications: ['Pump Stations', 'HVAC Systems', 'Conveyor Belts', 'Compressors'],
      features: ['Energy Savings', 'Precise Control', 'Commissioning', 'Retrofit Solutions']
    },
    {
      icon: Shield,
      title: 'MCC Panels',
      slug: 'mcc',
      desc: 'Motor Control Centers for industrial processes, with complete automation and protection.',
      image: '/images/solutions/mcc-panels.jpg',
      specs: 'Motor Control',
      brands: ['Schneider Electric', 'Siemens', 'ABB', 'Himel'],
      applications: ['Manufacturing Plants', 'Water Treatment', 'Mining', 'Oil & Gas'],
      features: ['Automation', 'Motor Protection', 'PLC Integration', 'Remote Monitoring']
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff20_1px,transparent_1px),linear-gradient(to_bottom,#ffffff20_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 text-center relative">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Our Solutions</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Comprehensive electrical engineering solutions across LV, MV, Solar, VFD, and MCC systems
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {businessUnits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-2"
                >
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = `https://picsum.photos/seed/solution${idx}/800/600`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded-xl shadow-lg">
                      <Icon className="w-6 h-6 text-[#006D77]" />
                    </div>
                    
                    <div className="absolute top-4 right-4 bg-[#006D77] text-white px-3 py-1.5 rounded-full text-xs font-medium">
                      {item.specs}
                    </div>

                    <div className="absolute bottom-4 left-4 flex items-center text-white/90 text-xs">
                      <MapPin size={14} className="mr-1.5" />
                      Kenya & East Africa
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{item.desc}</p>
                    
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Brands</p>
                      <div className="flex flex-wrap gap-2">
                        {item.brands.map((brand, i) => (
                          <span key={i} className="text-xs bg-[#006D77]/10 text-[#006D77] px-3 py-1 rounded-full">
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Applications</p>
                      <div className="flex flex-wrap gap-2">
                        {item.applications.map((app, i) => (
                          <span key={i} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <Link 
                      to={`/solutions/${item.slug}`} 
                      className="inline-flex items-center text-[#006D77] font-medium hover:gap-2 transition-all group"
                    >
                      Learn more 
                      <ChevronRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BrandsCarousel />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose Linear Power Systems</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Award className="w-12 h-12 text-[#006D77] mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 text-lg">Quality Assured</h3>
              <p className="text-gray-600 text-sm">ISO certified processes and quality control</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-[#006D77] mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 text-lg">Expert Team</h3>
              <p className="text-gray-600 text-sm">Experienced engineers and technicians</p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-[#006D77] mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 text-lg">Proven Track Record</h3>
              <p className="text-gray-600 text-sm">200+ successful projects completed</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;