import React from 'react';
import { Award, Users, TrendingUp, Shield } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'Committed to delivering the highest quality electrical solutions.'
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Putting our clients first in everything we do.'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Embracing new technologies for better solutions.'
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Uncompromising commitment to safety standards.'
    }
  ];

  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">About Linear Power Systems</h1>
          <p className="text-xl text-white/80 mt-4 max-w-2xl mx-auto">
            Engineering electrical excellence for reliable power systems across Kenya and East Africa
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Linear Power Systems Ltd is a leading electrical engineering company based in Nairobi, Kenya, 
            specializing in panel building, VFD installations, and complete electrical solutions.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-12">
            With over a decade of experience, we have established ourselves as a trusted partner for 
            industrial, commercial, and residential clients across East Africa.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-600">
                To deliver reliable, innovative, and sustainable electrical solutions that power 
                Africa's growth and development.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-600">
                To be the premier electrical engineering partner in East Africa, known for excellence, 
                integrity, and innovation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#006D77]">10+</div>
              <div className="text-sm text-gray-500">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#006D77]">200+</div>
              <div className="text-sm text-gray-500">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#006D77]">98%</div>
              <div className="text-sm text-gray-500">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#006D77]">50+</div>
              <div className="text-sm text-gray-500">Expert Team Members</div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="w-12 h-12 bg-[#006D77]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-[#006D77]" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{value.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;