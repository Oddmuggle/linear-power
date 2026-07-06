import React, { useState } from 'react';
import { ChevronRight, MapPin, Calendar } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: 'MV Switchgear Installation',
      location: 'Mombasa Industrial Area',
      image: '/images/projects/project-industrial.jpg',
      year: '2024',
      scope: '11kV Switchgear, 10 Panels',
      category: 'switchgear',
      link: '/projects/mombasa-industrial'
    },
    {
      title: 'VFD Retrofit Project',
      location: 'Nairobi Industrial Area',
      image: '/images/projects/project-commercial.jpg',
      year: '2023',
      scope: '250kW VFDs, MCC Upgrade',
      category: 'vfd',
      link: '/projects/nairobi-industrial'
    },
    {
      title: 'Distribution Board Manufacturing',
      location: 'Athi River Export Zone',
      image: '/images/projects/project-residential.jpg',
      year: '2024',
      scope: '50 Distribution Boards',
      category: 'distribution',
      link: '/projects/athi-river'
    },
    {
      title: 'Control Panel Building',
      location: 'Industrial Area, Nairobi',
      image: '/images/projects/project-solar-farm.jpg',
      year: '2023',
      scope: 'Automation Panels, PLC Integration',
      category: 'control',
      link: '/projects/nairobi-control-panels'
    },
    {
      title: 'LV Main Switchboard',
      location: 'Westlands, Nairobi',
      image: '/images/projects/project-industrial.jpg',
      year: '2024',
      scope: '5000A Main Switchboard',
      category: 'switchgear',
      link: '/projects/westlands-commercial'
    },
    {
      title: 'Pump Station VFDs',
      location: 'Ruiru, Kiambu',
      image: '/images/projects/project-commercial.jpg',
      year: '2023',
      scope: '8x 200kW VFDs',
      category: 'vfd',
      link: '/projects/ruiru-water'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'switchgear', label: 'Switchgear' },
    { id: 'vfd', label: 'VFD' },
    { id: 'distribution', label: 'Distribution' },
    { id: 'control', label: 'Control' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#006D77] font-semibold text-sm uppercase tracking-wider inline-block bg-[#006D77]/10 px-4 py-1.5 rounded-full">
            Recent Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
            Panel Building & Installation Projects
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Delivering MV/LV switchgear, VFD installations, and distribution boards across Kenya.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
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
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = `https://picsum.photos/seed/project${idx}/800/600`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                
                <div className="absolute top-3 right-3 bg-[#006D77] text-white px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
                  <Calendar size={12} />
                  {project.year}
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="flex items-center text-xs text-gray-300 mb-1.5">
                    <MapPin size={14} className="mr-1.5" />
                    {project.location}
                  </div>
                  <h3 className="text-lg font-bold mb-1">{project.title}</h3>
                  <p className="text-sm text-gray-300 mb-3">{project.scope}</p>
                  <a 
                    href={project.link} 
                    className="inline-flex items-center text-sm font-medium text-white bg-[#006D77] px-4 py-2 rounded-full hover:bg-[#00555C] transition-colors"
                  >
                    View Case Study 
                    <ChevronRight size={14} className="ml-1.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a 
            href="/projects" 
            className="inline-block border-2 border-[#006D77] text-[#006D77] px-6 py-3 rounded-full font-semibold hover:bg-[#006D77] hover:text-white transition-all"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;