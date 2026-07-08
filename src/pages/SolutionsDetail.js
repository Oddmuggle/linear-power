// pages/SolutionsDetail.js
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, ArrowLeft, MapPin } from 'lucide-react';

const SolutionsDetail = () => {
  const { slug } = useParams();

  const solutionsData = {
    'lv': {
      title: 'LV Systems',
      description: 'Low voltage distribution, panel building, and switchgear solutions for commercial and industrial applications.',
      specs: '415V, Distribution Boards',
      image: '/images/solutions/lv-panel-building.jpg',
      details: 'We design, manufacture, and install low voltage distribution systems including main switchboards, distribution boards, and protection systems.',
      features: ['Custom Panel Building', 'Distribution Boards', 'LV Switchgear', 'Protection Systems', 'Busbar Trunking', 'MCCB/ACB Panels'],
      applications: ['Commercial Buildings', 'Industrial Plants', 'Residential Complexes', 'Data Centers', 'Hospitals', 'Hotels'],
      brands: ['Schneider Electric', 'Siemens', 'ABB', 'Himel']
    },
    'solar': {
      title: 'Solar Energy',
      description: 'Complete solar solutions including PV systems, storage, and hybrid installations for residential and commercial use.',
      specs: '1kW - 1MW+',
      image: '/images/solutions/solar-installation.jpg',
      details: 'We provide end-to-end solar solutions from system design and procurement to installation and maintenance.',
      features: ['Grid-Tied Systems', 'Off-Grid Systems', 'Hybrid Systems', 'Battery Storage', 'Solar Water Heating', 'Solar Pumping'],
      applications: ['Residential Homes', 'Commercial Buildings', 'Industrial Facilities', 'Remote Communities', 'Agriculture', 'Hotels'],
      brands: ['Jinko Solar', 'Canadian Solar', 'Trina Solar', 'Schneider Electric']
    },
    'mv': {
      title: 'MV Systems',
      description: 'Medium voltage switchgear and protection systems for industrial and utility applications.',
      specs: '11kV, 33kV',
      image: '/images/solutions/mv-switchgear.jpg',
      details: 'We supply and install medium voltage switchgear, protection relays, and automation systems for substations and industrial facilities.',
      features: ['Switchgear', 'Protection Relays', 'Substation Automation', 'SCADA Integration', 'Transformer Protection', 'MV Cables'],
      applications: ['Substations', 'Industrial Plants', 'Utilities', 'Mining Operations', 'Data Centers', 'Infrastructure'],
      brands: ['ABB', 'Siemens', 'Schneider Electric']
    },
    'vfd': {
      title: 'VFD Drives',
      description: 'Variable Frequency Drive installation, programming, and commissioning for optimal motor control.',
      specs: '0.75kW - 500kW',
      image: '/images/solutions/vfd-installation.jpg',
      details: 'We specialize in VFD selection, installation, programming, and commissioning for energy savings and precise motor control.',
      features: ['Energy Savings', 'Precise Control', 'Commissioning', 'Retrofit Solutions', 'Harmonic Filtering', 'Remote Monitoring'],
      applications: ['Pump Stations', 'HVAC Systems', 'Conveyor Belts', 'Compressors', 'Fans', 'Crushers'],
      brands: ['Danfoss', 'ABB', 'Siemens', 'Schneider Electric']
    },
    'mcc': {
      title: 'MCC Panels',
      description: 'Motor Control Centers for industrial processes, with complete automation and protection.',
      specs: 'Motor Control',
      image: '/images/solutions/mcc-panels.jpg',
      details: 'We design and build Motor Control Centers with PLC integration, protection systems, and remote monitoring capabilities.',
      features: ['Automation', 'Motor Protection', 'PLC Integration', 'Remote Monitoring', 'Soft Starters', 'VFD Integration'],
      applications: ['Manufacturing Plants', 'Water Treatment', 'Mining', 'Oil & Gas', 'Food Processing', 'Pharmaceuticals'],
      brands: ['Schneider Electric', 'Siemens', 'ABB', 'Himel']
    }
  };

  const solution = solutionsData[slug];

  if (!solution) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Solution not found</h1>
          <Link to="/solutions" className="text-[#006D77] hover:underline mt-2 inline-block">
            Back to Solutions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative py-12 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <Link to="/solutions" className="inline-flex items-center text-white/80 hover:text-white text-sm mb-4">
            <ArrowLeft size={16} className="mr-2" />
            Back to Solutions
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">{solution.title}</h1>
          <p className="text-lg text-white/80 mt-2 max-w-2xl">{solution.description}</p>
          <div className="flex items-center text-white/70 text-sm mt-3">
            <MapPin size={16} className="mr-2" />
            Kenya & East Africa
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <img 
                src={solution.image}
                alt={solution.title}
                className="w-full h-64 object-cover rounded-xl shadow-md"
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${slug}/800/600`;
                }}
              />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Overview</h2>
              <p className="text-gray-600 leading-relaxed">{solution.details}</p>
              <div className="mt-4">
                <span className="text-sm font-semibold text-gray-500">Specifications:</span>
                <span className="ml-2 text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-full">{solution.specs}</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {solution.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                    <Check size={16} className="text-[#006D77] flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Applications</h3>
              <ul className="space-y-2">
                {solution.applications.map((app, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                    <Check size={16} className="text-[#006D77] flex-shrink-0 mt-0.5" />
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 p-6 bg-gray-50 rounded-xl">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Brands We Work With</h3>
            <div className="flex flex-wrap gap-2">
              {solution.brands.map((brand, idx) => (
                <span key={idx} className="bg-white px-3 py-1.5 rounded-full text-sm text-gray-700 shadow-sm border border-gray-100">
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 p-6 bg-[#006D77]/5 rounded-xl text-center border border-[#006D77]/10">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Need This Solution?</h3>
            <p className="text-gray-600 text-sm mb-4">Contact our expert team for a free consultation</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/contact" className="bg-[#006D77] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#00555C] transition-all text-sm">
                Get a Quote
              </Link>
              <a href="tel:+254707726091" className="border-2 border-[#006D77] text-[#006D77] px-6 py-2.5 rounded-full font-semibold hover:bg-[#006D77] hover:text-white transition-all text-sm">
                Call +254 707 726 091
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolutionsDetail;