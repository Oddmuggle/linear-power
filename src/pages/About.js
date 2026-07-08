// pages/About.js
import React from 'react';
import { Award, Users, TrendingUp, Shield, CheckCircle } from 'lucide-react';
import BrandsCarousel from '../components/BrandsCarousel';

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

  const achievements = [
    { number: '10+', label: 'Years Experience' },
    { number: '200+', label: 'Projects Completed' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '50+', label: 'Expert Team Members' }
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative py-16 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff20_1px,transparent_1px),linear-gradient(to_bottom,#ffffff20_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>
        <div className="container mx-auto px-4 lg:px-8 text-center relative">
          <div className="mb-6">
            <img 
              src="/images/logo/logo-header.png" 
              alt="Linear Power Systems Ltd" 
              className="h-24 md:h-32 lg:h-36 w-auto object-contain mx-auto"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
                const parent = e.target.parentElement;
                const fallback = document.createElement('div');
                fallback.className = 'w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto shadow-2xl';
                fallback.innerHTML = '<span class="text-white font-extrabold text-3xl md:text-4xl lg:text-5xl">LPS</span>';
                parent.appendChild(fallback);
              }}
            />
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">About Linear Power Systems</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
            Engineering electrical excellence for reliable power systems across Kenya and East Africa
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <div className="border-l-4 border-[#006D77] pl-5 mb-10">
            <p className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
              We are a leading electrical engineering company based in Nairobi, Kenya, 
              specializing in panel building, VFD installations, and complete electrical solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#006D77]">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To deliver reliable, innovative, and sustainable electrical solutions that power 
                Africa's growth and development.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#008B8B]">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be the premier electrical engineering partner in East Africa, known for excellence, 
                integrity, and innovation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {achievements.map((item, idx) => (
              <div key={idx} className="text-center p-5 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="text-3xl md:text-4xl font-bold text-[#006D77]">{item.number}</div>
                <div className="text-xs text-gray-500 font-medium mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-4 gap-5">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className="text-center p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-14 h-14 bg-[#006D77]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-7 h-7 text-[#006D77]" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-base">{value.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{value.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 bg-[#006D77]/5 rounded-xl p-6 text-center border border-[#006D77]/10">
            <CheckCircle className="w-10 h-10 text-[#006D77] mx-auto mb-3" />
            <p className="text-base text-gray-700 font-medium">
              Trusted by leading companies across Kenya and East Africa
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">Why Choose Linear Power Systems</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center bg-white rounded-xl p-6 shadow-sm">
              <Award className="w-12 h-12 text-[#006D77] mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Quality Assured</h3>
              <p className="text-gray-600 text-sm">ISO certified processes and quality control</p>
            </div>
            <div className="text-center bg-white rounded-xl p-6 shadow-sm">
              <Users className="w-12 h-12 text-[#006D77] mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Expert Team</h3>
              <p className="text-gray-600 text-sm">Experienced engineers and technicians</p>
            </div>
            <div className="text-center bg-white rounded-xl p-6 shadow-sm">
              <TrendingUp className="w-12 h-12 text-[#006D77] mx-auto mb-3" />
              <h3 className="font-bold text-gray-900">Proven Track Record</h3>
              <p className="text-gray-600 text-sm">200+ successful projects completed</p>
            </div>
          </div>
        </div>
      </section>

      <BrandsCarousel />
    </div>
  );
};

export default About;