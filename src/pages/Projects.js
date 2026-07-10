// pages/Projects.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 'automatic-generator-scheduler',
      title: 'Automatic Generator Scheduler',
      location: 'Nyeri Golf, Safaricom Data Center',
      image: '/images/projects/automatic-generator-scheduler.jpg',
      year: '2025',
      scope: 'Generator Automation & Control',
      category: 'automation',
      link: '/projects/automatic-generator-scheduler'
    },
    {
      id: 'mv-switchgear-nairobi',
      title: 'MV Switchgear Installation',
      location: 'Nairobi Industrial Area',
      image: '/images/projects/mv-switchgear-nairobi.jpg',
      year: '2025',
      scope: '11kV Switchgear, 10 Panels',
      category: 'switchgear',
      link: '/projects/mv-switchgear-nairobi'
    },
    {
      id: 'vfd-retrofit-nairobi',
      title: 'VFD Retrofit Project',
      location: 'Nairobi Industrial Area',
      image: '/images/projects/vfd-retrofit-nairobi.jpg',
      year: '2025',
      scope: '250kW VFDs, MCC Upgrade',
      category: 'vfd',
      link: '/projects/vfd-retrofit-nairobi'
    },
    {
      id: 'db-manufacturing-nairobi',
      title: 'Distribution Board Manufacturing',
      location: 'Nairobi Export Zone',
      image: '/images/projects/db-manufacturing-nairobi.jpg',
      year: '2026',
      scope: '50 Distribution Boards',
      category: 'distribution',
      link: '/projects/db-manufacturing-nairobi'
    },
    {
      id: 'control-panel-nairobi',
      title: 'Control Panel Building',
      location: 'Industrial Area, Nairobi',
      image: '/images/projects/control-panel-nairobi.jpg',
      year: '2025',
      scope: 'Automation Panels, PLC Integration',
      category: 'control',
      link: '/projects/control-panel-nairobi'
    },
    {
      id: 'lv-switchboard-nairobi',
      title: 'LV Main Switchboard',
      location: 'Westlands, Nairobi',
      image: '/images/projects/lv-switchboard-nairobi.jpg',
      year: '2026',
      scope: '5000A Main Switchboard',
      category: 'switchgear',
      link: '/projects/lv-switchboard-nairobi'
    },
    {
      id: 'pump-station-vfd-nairobi',
      title: 'Pump Station VFDs',
      location: 'Nairobi Water Works',
      image: '/images/projects/pump-station-vfd-nairobi.jpg',
      year: '2025',
      scope: '8x 200kW VFDs',
      category: 'vfd',
      link: '/projects/pump-station-vfd-nairobi'
    },
    {
      id: 'commercial-solar-nakuru',
      title: 'Commercial Solar Installation',
      location: 'Nakuru, Kenya',
      image: '/images/projects/commercial-solar-nakuru.jpg',
      year: '2026',
      scope: '500kW Grid-Tied System',
      category: 'solar',
      link: '/projects/commercial-solar-nakuru'
    }
  ];

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'switchgear', label: 'Switchgear' },
    { id: 'vfd', label: 'VFD' },
    { id: 'distribution', label: 'Distribution' },
    { id: 'control', label: 'Control' },
    { id: 'solar', label: 'Solar' },
    { id: 'automation', label: 'Automation' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-16">
      {/* Hero - Tighter */}
      <section className="py-10 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold">Our Projects</h1>
          <p className="text-sm text-white/80 mt-1">Delivering electrical solutions across Kenya since 2025</p>
        </div>
      </section>

      {/* Projects - Tighter */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-1.5 mb-6">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  filter === f.id
                    ? 'bg-[#006D77] text-white shadow'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map((project) => (
              <Link 
                key={project.id} 
                to={project.link}
                className="group bg-white rounded-lg overflow-hidden shadow hover:shadow-md transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/seed/${project.id}/800/600`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  <div className="absolute top-2 right-2 bg-[#006D77] text-white px-2 py-0.5 rounded-full text-[10px]">
                    <Calendar size={10} className="inline mr-1" />
                    {project.year}
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                    <div className="flex items-center text-[10px] text-gray-300 mb-0.5">
                      <MapPin size={10} className="mr-1" />
                      {project.location}
                    </div>
                    <h3 className="font-bold text-sm">{project.title}</h3>
                    <p className="text-[10px] text-gray-300">{project.scope}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;