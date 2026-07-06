import React from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Calendar, Check } from 'lucide-react';

const ProjectDetail = () => {
  const { slug } = useParams();

  // Project data mapping
  const projectData = {
    'mombasa-industrial': {
      title: 'MV Switchgear Installation',
      location: 'Mombasa Industrial Area',
      year: '2024',
      scope: '11kV Switchgear, 10 Panels',
      description: 'Complete installation of medium voltage switchgear for a large industrial facility in Mombasa.',
      challenges: 'Limited space, tight timeline, complex integration with existing systems',
      solutions: 'Custom compact design, efficient project management, seamless integration with existing infrastructure',
      results: 'System operational within 4 weeks, 99.9% reliability achieved'
    },
    'nairobi-industrial': {
      title: 'VFD Retrofit Project',
      location: 'Nairobi Industrial Area',
      year: '2023',
      scope: '250kW VFDs, MCC Upgrade',
      description: 'Retrofit of existing motor control systems with modern VFD technology for energy savings.',
      challenges: 'Legacy system integration, production downtime minimization',
      solutions: 'Phased installation approach, custom programming, operator training',
      results: '30% energy savings, improved motor control, reduced maintenance'
    },
    'athi-river': {
      title: 'Distribution Board Manufacturing',
      location: 'Athi River Export Zone',
      year: '2024',
      scope: '50 Distribution Boards',
      description: 'Design and manufacture of 50 custom distribution boards for a new export zone facility.',
      challenges: 'High volume, strict quality standards, tight delivery schedule',
      solutions: 'Streamlined production process, quality control systems, efficient logistics',
      results: '100% on-time delivery, zero defects, client satisfaction'
    },
    'nairobi-control-panels': {
      title: 'Control Panel Building',
      location: 'Industrial Area, Nairobi',
      year: '2023',
      scope: 'Automation Panels, PLC Integration',
      description: 'Custom control panels with PLC integration for industrial automation.',
      challenges: 'Complex automation requirements, integration with multiple systems',
      solutions: 'Custom programming, modular design, thorough testing',
      results: 'Fully automated system, reduced operator intervention, increased productivity'
    },
    'westlands-commercial': {
      title: 'LV Main Switchboard',
      location: 'Westlands, Nairobi',
      year: '2024',
      scope: '5000A Main Switchboard',
      description: 'Installation of a 5000A main switchboard for a commercial building in Westlands.',
      challenges: 'Space constraints, high power requirements, safety compliance',
      solutions: 'Compact design, advanced protection systems, safety certifications',
      results: 'Reliable power distribution, improved safety, client satisfaction'
    },
    'ruiru-water': {
      title: 'Pump Station VFDs',
      location: 'Ruiru, Kiambu',
      year: '2023',
      scope: '8x 200kW VFDs',
      description: 'Installation of 8 variable frequency drives for a water pump station.',
      challenges: 'Harsh environment, continuous operation requirement, efficiency optimization',
      solutions: 'Robust VFD selection, protective enclosures, advanced control algorithms',
      results: '40% energy savings, improved water pressure, reliable operation'
    }
  };

  const project = projectData[slug] || projectData['mombasa-industrial'];

  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-bold">{project.title}</h1>
          <div className="flex flex-wrap gap-4 mt-4">
            <span className="flex items-center gap-2 text-white/80">
              <MapPin size={18} />
              {project.location}
            </span>
            <span className="flex items-center gap-2 text-white/80">
              <Calendar size={18} />
              {project.year}
            </span>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Project Overview</h2>
              <p className="text-gray-700 leading-relaxed">{project.description}</p>
              <p className="text-gray-700 leading-relaxed mt-2">Scope: {project.scope}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">Challenge</h3>
                <p className="text-gray-600 text-sm">{project.challenges}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">Solution</h3>
                <p className="text-gray-600 text-sm">{project.solutions}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">Result</h3>
                <p className="text-gray-600 text-sm">{project.results}</p>
              </div>
            </div>
            <div className="bg-[#006D77]/5 rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Need a Similar Project?</h3>
              <p className="text-gray-600 mb-4">Let's discuss your electrical project needs</p>
              <a href="/contact" className="inline-block bg-[#006D77] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#00555C] transition-all">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;