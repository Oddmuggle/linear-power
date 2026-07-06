import React from 'react';
import { Send, Phone } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-[#006D77] to-[#008B8B] text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Panel Building or VFD Installation?
          </h2>
          <p className="text-teal-100 text-base md:text-lg max-w-2xl mx-auto mb-8">
            MV/LV switchgear, distribution boards, and site installations. 
            Contact our engineering team in Nairobi for a free consultation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#006D77] px-8 py-3.5 rounded-full font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-sm">
              <Send size={18} />
              Request Quote
            </button>
            <a 
              href="tel:+254707726091" 
              className="border-2 border-white text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Phone size={18} />
              Call +254 707 726 091
            </a>
          </div>
          
          <div className="flex items-center justify-center gap-6 mt-6 text-teal-100 text-sm">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-teal-300 rounded-full"></span>
              Free Consultation
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-teal-300 rounded-full"></span>
              Same-Day Response
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-teal-300 rounded-full"></span>
              Expert Engineers
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;