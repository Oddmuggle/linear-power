// pages/Projects.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, MapPin, Calendar } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 'mv-switchgear-mombasa',
      title: 'MV Switchgear Installation',
      location: 'Mombasa Industrial Area',
      image: '/images/projects/mv-switchgear-mombasa.jpg',
      year: '2024',
      scope: '11kV Switchgear, 10 Panels',
      category: 'switchgear',
      link: '/projects/mv-switchgear-mombasa'
    },
    {
      id: 'vfd-retrofit-nairobi',
      title: 'VFD Retrofit Project',
      location: 'Nairobi Industrial Area',
      image: '/images/projects/vfd-retrofit-nairobi.jpg',
      year: '2023',
      scope: '250kW VFDs, MCC Upgrade',
      category: 'vfd',
      link: '/projects/vfd-retrofit-nairobi'
    },
    {
      id: 'db-manufacturing-athi-river',
      title: 'Distribution Board Manufacturing',
      location: 'Athi River Export Zone',
      image: '/images/projects/db-manufacturing-athi-river.jpg',
      year: '2024',
      scope: '50 Distribution Boards',
      category: 'distribution',
      link: '/projects/db-manufacturing-athi-river'
    },
    {
      id: 'control-panel-nairobi',
      title: 'Control Panel Building',
      location: 'Industrial Area, Nairobi',
      image: '/images/projects/control-panel-nairobi.jpg',
      year: '2023',
      scope: 'Automation Panels, PLC Integration',
      category: 'control',
      link: '/projects/control-panel-nairobi'
    },
    {
      id: 'lv-switchboard-westlands',
      title: 'LV Main Switchboard',
      location: 'Westlands, Nairobi',
      image: '/images/projects/lv-switchboard-westlands.jpg',
      year: '2024',
      scope: '5000A Main Switchboard',
      category: 'switchgear',
      link: '/projects/lv-switchboard-westlands'
    },
    {
      id: 'pump-station-vfd-ruiru',
      title: 'Pump Station VFDs',
      location: 'Ruiru, Kiambu',
      image: '/images/projects/pump-station-vfd-ruiru.jpg',
      year: '2023',
      scope: '8x 200kW VFDs',
      category: 'vfd',
      link: '/projects/pump-station-vfd-ruiru'
    },
    {
      id: 'commercial-solar-upperhill',
      title: 'Commercial Solar Installation',
      location: 'Upper Hill, Nairobi',
      image: '/images/projects/commercial-solar-upperhill.jpg',
      year: '2024',
      scope: '500kW Grid-Tied System',
      category: 'solar',
      link: '/projects/commercial-solar-upperhill'
    },
    {
      id: 'solar-hybrid-thika',
      title: 'Solar Hybrid System',
      location: 'Thika, Kiambu',
      image: '/images/projects/solar-hybrid-thika.jpg',
      year: '2023',
      scope: '200kW Hybrid System',
      category: 'solar',
      link: '/projects/solar-hybrid-thika'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'switchgear', label: 'Switchgear' },
    { id: 'vfd', label: 'VFD' },
    { id: 'distribution', label: 'Distribution' },
    { id: 'control', label: 'Control' },
    { id: 'solar', label: 'Solar' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative py-12 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold">Our Projects</h1>
          <p className="text-lg text-white/80 mt-2 max-w-2xl mx-auto">
            Delivering electrical solutions across Kenya
          </p>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  filter === f.id
                    ? 'bg-[#006D77] text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all">
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/seed/${project.id}/800/600`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  <div className="absolute top-3 right-3 bg-[#006D77] text-white px-2 py-1 rounded-full text-xs">
                    <Calendar size={12} className="inline mr-1" />
                    {project.year}
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <div className="flex items-center text-xs text-gray-300 mb-1">
                      <MapPin size={12} className="mr-1" />
                      {project.location}
                    </div>
                    <h3 className="font-bold text-base">{project.title}</h3>
                    <p className="text-xs text-gray-300">{project.scope}</p>
                  </div>
                </div>
                <div className="p-4">
                  <Link 
                    to={project.link}
                    className="inline-flex items-center text-[#006D77] font-medium text-sm hover:gap-1 transition-all"
                  >
                    View Case Study
                    <ChevronRight size={14} className="ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;