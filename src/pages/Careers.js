import React from 'react';

const Careers = () => {
  const jobs = [
    {
      title: 'Electrical Engineer',
      department: 'Engineering',
      location: 'Nairobi',
      type: 'Full-time',
      description: 'Design and oversee electrical panel building projects.'
    },
    {
      title: 'Solar Project Manager',
      department: 'Renewable Energy',
      location: 'Nairobi',
      type: 'Full-time',
      description: 'Manage solar installation projects from design to completion.'
    },
    {
      title: 'VFD Technician',
      department: 'Technical Services',
      location: 'Nairobi',
      type: 'Full-time',
      description: 'Install, program, and maintain VFD systems.'
    },
    {
      title: 'Electrical Draughtsman',
      department: 'Engineering',
      location: 'Nairobi',
      type: 'Full-time',
      description: 'Create electrical drawings and schematics using CAD software.'
    }
  ];

  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Join Our Team</h1>
          <p className="text-xl text-white/80 mt-4 max-w-2xl mx-auto">
            Build your career with East Africa's leading electrical engineering company
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8 rounded">
            <p className="text-sm text-gray-700">
              <strong>Note:</strong> We're always looking for talented individuals. If you don't see a suitable position below,
              send your CV to careers@linearpowersystems.co.ke
            </p>
          </div>

          <div className="space-y-6">
            {jobs.map((job, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-100">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <span className="text-sm text-gray-600">{job.department}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{job.location}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm bg-[#006D77]/10 text-[#006D77] px-2 py-0.5 rounded-full">{job.type}</span>
                    </div>
                    <p className="text-gray-600 mt-2">{job.description}</p>
                  </div>
                  <button className="bg-[#006D77] text-white px-6 py-2 rounded-full hover:bg-[#00555C] transition-all text-sm whitespace-nowrap">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;