// pages/Solutions.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Settings, Gauge, Sun, Shield, ChevronRight, MapPin } from 'lucide-react';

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
    <div className="pt-16 lg:pt-20">
      <section className="relative py-12 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff20_1px,transparent_1px),linear-gradient(to_bottom,#ffffff20_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 text-center relative">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">Our Solutions</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
            Comprehensive electrical engineering solutions across LV, MV, Solar, VFD, and MCC systems
          </p>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessUnits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = `https://picsum.photos/seed/solution${idx}/800/600`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm p-2 rounded-lg shadow-lg">
                      <Icon className="w-5 h-5 text-[#006D77]" />
                    </div>
                    
                    <div className="absolute top-3 right-3 bg-[#006D77] text-white px-2 py-1 rounded-full text-xs font-medium">
                      {item.specs}
                    </div>

                    <div className="absolute bottom-3 left-3 flex items-center text-white/90 text-xs">
                      <MapPin size={12} className="mr-1" />
                      Kenya & East Africa
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">{item.desc}</p>
                    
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
    </div>
  );
};

export default Solutions;