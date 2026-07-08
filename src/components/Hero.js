// components/Hero.js
import React, { useState, useEffect } from 'react';
import { ChevronRight, MapPin, Award, ChevronLeft, ChevronRight as ChevronRightIcon } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: '/images/hero/hero-slide-1.jpg',
      title: 'Experts in Panel Building',
      subtitle: 'MV/LV switchgear, VFDs & Distribution Boards',
      description: 'Specialists in MV/LV switchgear, VFD installations, distribution boards, and complete site electrical solutions across Kenya and East Africa.',
      badge: 'Since 2010'
    },
    {
      image: '/images/hero/hero-slide-2.jpg',
      title: 'Solar Energy Solutions',
      subtitle: 'Powering Africa\'s Sustainable Future',
      description: 'Complete solar solutions including PV systems, battery storage, and hybrid installations for residential, commercial, and industrial applications.',
      badge: 'Renewable Energy'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section id="home" className="pt-16 lg:pt-20 relative overflow-hidden">
      <div className="relative h-[80vh] min-h-[500px] max-h-[700px]">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
          style={{ 
            backgroundImage: `url(${slide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
        </div>

        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl hero-slide">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-medium mb-5 border border-white/20">
                <MapPin size={15} className="mr-2" />
                Nairobi, Kenya • {slide.badge}
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-[1.1] mb-3">
                {slide.title}
                <br />
                <span className="text-[#2F9ED9] relative inline-block">
                  {slide.subtitle}
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q25 0 50 5 Q75 10 100 5" stroke="#2F9ED9" strokeWidth="3" fill="none" opacity="0.5"/>
                  </svg>
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-white/90 mt-3 leading-relaxed max-w-xl">
                {slide.description}
              </p>
              
              <div className="flex flex-wrap gap-3 mt-6">
                <a
                  href="/solutions"
                  className="bg-[#006D77] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#00555C] transition-all shadow-lg hover:shadow-xl flex items-center gap-2 text-sm"
                >
                  Explore Solutions
                  <ChevronRight size={17} />
                </a>
                <a
                  href="/projects"
                  className="border-2 border-white/50 text-white px-7 py-3 rounded-full font-semibold hover:bg-white/10 transition-all text-sm"
                >
                  View Projects
                </a>
              </div>

              <div className="flex flex-wrap gap-6 mt-8">
                <div>
                  <div className="text-2xl font-bold text-white">200+</div>
                  <div className="text-xs text-white/70 font-medium">Panels Built</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">50+</div>
                  <div className="text-xs text-white/70 font-medium">VFD Installations</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">100+</div>
                  <div className="text-xs text-white/70 font-medium">Sites Completed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#2F9ED9]">98%</div>
                  <div className="text-xs text-white/70 font-medium">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 w-9 h-9 lg:w-11 lg:h-11 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-all text-white border border-white/20"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 w-9 h-9 lg:w-11 lg:h-11 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-all text-white border border-white/20"
        >
          <ChevronRightIcon size={18} />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`slide-indicator h-1.5 rounded-full transition-all ${
                currentSlide === index 
                  ? 'w-7 bg-[#006D77]' 
                  : 'w-1.5 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;