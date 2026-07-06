import React from 'react';
import { Zap, Settings, Gauge, Sun, Shield, ChevronRight, MapPin, Check } from 'lucide-react';

const Solutions = () => {
  const businessUnits = [
    {
      icon: Settings,
      title: 'LV Systems',
      desc: 'Low voltage distribution, panel building, and switchgear solutions for commercial and industrial applications.',
      image: '/images/solutions/lv-panel-building.jpg',
      specs: '415V, Distribution Boards',
      features: ['Panel Building', 'Distribution Boards', 'LV Switchgear']
    },
    {
      icon: Sun,
      title: 'Solar Energy',
      desc: 'Complete solar solutions including PV systems, storage, and hybrid installations for residential and commercial use.',
      image: '/images/solutions/solar-installation.jpg',
      specs: '1kW - 1MW+',
      features: ['Grid-Tied', 'Off-Grid', 'Hybrid Systems']
    },
    {
      icon: Zap,
      title: 'MV Systems',
      desc: 'Medium voltage switchgear and protection systems for industrial and utility applications.',
      image: '/images/solutions/mv-switchgear.jpg',
      specs: '11kV, 33kV',
      features: ['Switchgear', 'Protection', 'Substations']
    },
    {
      icon: Gauge,
      title: 'VFD Drives',
      desc: 'Variable Frequency Drive installation, programming, and commissioning for optimal motor control.',
      image: '/images/solutions/vfd-installation.jpg',
      specs: '0.75kW - 500kW',
      features: ['Energy Savings', 'Precise Control', 'Commissioning']
    },
    {
      icon: Shield,
      title: 'MCC Panels',
      desc: 'Motor Control Centers for industrial processes, with complete automation and protection.',
      image: '/images/solutions/mcc-panels.jpg',
      specs: 'Motor Control',
      features: ['Automation', 'Protection', 'Integration']
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#006D77] font-semibold text-sm uppercase tracking-wider inline-block bg-[#006D77]/10 px-4 py-1.5 rounded-full">
            Our Business Units
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
            Electrical Solutions for Every Need
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Comprehensive electrical engineering solutions across LV, MV, Solar, VFD, and MCC systems.
          </p>
        </div>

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
                      e.target.src = `https://picsum.photos/seed/${item.title.toLowerCase().replace(/ /g, '')}/800/600`;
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
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.features.map((feature, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full flex items-center gap-1">
                        <Check size={12} className="text-[#006D77]" />
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <a 
                    href={`/solutions/${item.title.toLowerCase().replace(/ /g, '-')}`} 
                    className="inline-flex items-center text-[#006D77] font-medium hover:gap-2 transition-all group"
                  >
                    Learn more 
                    <ChevronRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Solutions;