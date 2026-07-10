import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Calendar, Check, ArrowLeft } from 'lucide-react';

const ProjectDetail = () => {
  const { slug } = useParams();

  const projectData = {
    'automatic-generator-scheduler': {
      title: 'Automatic Generator Scheduler',
      location: 'Nyeri Golf, Safaricom Data Center',
      year: '2025',
      scope: 'Generator Automation & Control',
      description: 'Complete generator automation and scheduling system for critical data center operations.',
      challenges: 'Complex scheduling requirements, integration with existing infrastructure, 24/7 uptime requirement',
      solutions: 'Custom PLC programming, redundant control system, seamless integration with building management',
      results: '100% automated generator scheduling, reduced fuel consumption, improved reliability'
    },
    'mv-switchgear-nairobi': {
      title: 'MV Switchgear Installation',
      location: 'Nairobi Industrial Area',
      year: '2025',
      scope: '11kV Switchgear, 10 Panels',
      description: 'Complete installation of medium voltage switchgear for a large industrial facility in Nairobi.',
      challenges: 'Limited space, tight timeline, complex integration with existing systems',
      solutions: 'Custom compact design, efficient project management, seamless integration with existing infrastructure',
      results: 'System operational within 4 weeks, 99.9% reliability achieved'
    },
    'vfd-retrofit-nairobi': {
      title: 'VFD Retrofit Project',
      location: 'Nairobi Industrial Area',
      year: '2025',
      scope: '250kW VFDs, MCC Upgrade',
      description: 'Retrofit of existing motor control systems with modern VFD technology for energy savings.',
      challenges: 'Legacy system integration, production downtime minimization',
      solutions: 'Phased installation approach, custom programming, operator training',
      results: '30% energy savings, improved motor control, reduced maintenance'
    },
    'db-manufacturing-nairobi': {
      title: 'Distribution Board Manufacturing',
      location: 'Nairobi Export Zone',
      year: '2026',
      scope: '50 Distribution Boards',
      description: 'Design and manufacture of 50 custom distribution boards for a new export zone facility.',
      challenges: 'High volume, strict quality standards, tight delivery schedule',
      solutions: 'Streamlined production process, quality control systems, efficient logistics',
      results: '100% on-time delivery, zero defects, client satisfaction'
    },
    'control-panel-nairobi': {
      title: 'Control Panel Building',
      location: 'Industrial Area, Nairobi',
      year: '2025',
      scope: 'Automation Panels, PLC Integration',
      description: 'Custom control panels with PLC integration for industrial automation.',
      challenges: 'Complex automation requirements, integration with multiple systems',
      solutions: 'Custom programming, modular design, thorough testing',
      results: 'Fully automated system, reduced operator intervention, increased productivity'
    },
    'lv-switchboard-nairobi': {
      title: 'LV Main Switchboard',
      location: 'Westlands, Nairobi',
      year: '2026',
      scope: '5000A Main Switchboard',
      description: 'Installation of a 5000A main switchboard for a commercial building in Westlands.',
      challenges: 'Space constraints, high power requirements, safety compliance',
      solutions: 'Compact design, advanced protection systems, safety certifications',
      results: 'Reliable power distribution, improved safety, client satisfaction'
    },
    'pump-station-vfd-nairobi': {
      title: 'Pump Station VFDs',
      location: 'Nairobi Water Works',
      year: '2025',
      scope: '8x 200kW VFDs',
      description: 'Installation of 8 variable frequency drives for a water pump station.',
      challenges: 'Harsh environment, continuous operation requirement, efficiency optimization',
      solutions: 'Robust VFD selection, protective enclosures, advanced control algorithms',
      results: '40% energy savings, improved water pressure, reliable operation'
    },
    'commercial-solar-nakuru': {
      title: 'Commercial Solar Installation',
      location: 'Nakuru, Kenya',
      year: '2026',
      scope: '500kW Grid-Tied System',
      description: 'Installation of a 500kW grid-tied solar system for a commercial facility in Nakuru.',
      challenges: 'Large scale installation, grid integration, minimal disruption to operations',
      solutions: 'Phased installation, advanced grid-tied inverters, professional project management',
      results: '60% reduction in electricity costs, clean energy generation, rapid ROI'
    }
  };

  const project = projectData[slug];

  if (!project) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Project not found</h1>
          <Link to="/projects" className="text-[#006D77] hover:underline mt-2 inline-block">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Hero - Tighter */}
      <section className="py-10 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <Link to="/projects" className="inline-flex items-center text-white/80 hover:text-white text-sm mb-3 transition-colors">
            <ArrowLeft size={16} className="mr-2" />
            Back to Projects
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">{project.title}</h1>
          <div className="flex flex-wrap gap-4 mt-3">
            <span className="flex items-center gap-2 text-white/80 text-sm">
              <MapPin size={16} />
              {project.location}
            </span>
            <span className="flex items-center gap-2 text-white/80 text-sm">
              <Calendar size={16} />
              {project.year}
            </span>
          </div>
        </div>
      </section>

      {/* Content - Tighter */}
      <section className="py-8">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Project Overview</h2>
              <p className="text-gray-700 leading-relaxed">{project.description}</p>
              <p className="text-gray-600 text-sm mt-2 font-medium">Scope: {project.scope}</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">Challenge</h3>
                <p className="text-gray-600 text-sm">{project.challenges}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">Solution</h3>
                <p className="text-gray-600 text-sm">{project.solutions}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">Result</h3>
                <p className="text-gray-600 text-sm">{project.results}</p>
              </div>
            </div>

            <div className="bg-[#006D77]/5 rounded-xl p-6 text-center">
              <h3 className="text-lg font-bold text-gray-900 mb-1">Need a Similar Project?</h3>
              <p className="text-gray-600 text-sm mb-3">Let's discuss your electrical project needs</p>
              <Link to="/contact" className="inline-block bg-[#006D77] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#00555C] transition-all text-sm">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;