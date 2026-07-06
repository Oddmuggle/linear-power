import React from 'react';
import { ChevronRight, MapPin, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-28 pb-16 bg-gradient-to-br from-[#f8fafc] to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#006D77_1px,transparent_1px),linear-gradient(to_bottom,#006D77_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>
      
      {/* Decorative Circles */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#006D77] rounded-full opacity-[0.05] blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#2F9ED9] rounded-full opacity-[0.05] blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            {/* Location Badge */}
            <div className="inline-flex items-center bg-[#006D77]/10 text-[#006D77] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <MapPin size={16} className="mr-2" />
              Nairobi, Kenya • Since 2010
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Experts in{' '}
              <span className="text-[#006D77] relative">
                Panel Building
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q25 0 50 5 Q75 10 100 5" stroke="#006D77" strokeWidth="2" fill="none" opacity="0.3"/>
                </svg>
              </span>
              <br />
              <span className="text-gray-800">& Electrical Installations</span>
            </h1>
            <p className="text-lg text-gray-600 mt-6 leading-relaxed max-w-xl lg:mx-0 mx-auto">
              Specialists in MV/LV switchgear, VFDs, distribution boards, and complete site installations across Kenya and East Africa.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start">
              <button className="bg-[#006D77] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#00555C] transition-all shadow-lg hover:shadow-xl flex items-center gap-2 text-sm">
                Explore Solutions
                <ChevronRight size={18} />
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-3.5 rounded-full font-semibold hover:border-[#006D77] hover:text-[#006D77] transition-all text-sm">
                View Projects
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-10 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#006D77]">200+</div>
                <div className="text-sm text-gray-500 font-medium">Panels Built</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#006D77]">50+</div>
                <div className="text-sm text-gray-500 font-medium">VFD Installations</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#006D77]">100+</div>
                <div className="text-sm text-gray-500 font-medium">Sites Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#006D77]">98%</div>
                <div className="text-sm text-gray-500 font-medium">Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#006D77] to-[#2F9ED9] rounded-2xl opacity-20 blur-2xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
                <img 
                  src="/images/hero/hero-panel-building.jpg"
                  alt="Electrical Panel Building"
                  className="w-full h-72 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://picsum.photos/seed/hero/800/500';
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <span className="text-white font-medium text-sm">MV Switchgear Panel • 11kV</span>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg px-4 py-3 hidden sm:block">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#006D77]" />
                  <span className="text-sm font-semibold text-gray-800">ISO Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;