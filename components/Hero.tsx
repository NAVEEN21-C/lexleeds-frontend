
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Digital agency workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/70 to-red-900/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center text-white">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-sm font-bold uppercase tracking-widest backdrop-blur-sm">
          Next-Gen Digital Agency
        </div>
        <h2 className="text-5xl md:text-8xl font-bold mb-6 leading-tight max-w-5xl mx-auto">
          Scale Your Business with <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-red-700">Digital Mastery</span>
        </h2>
        <p className="text-lg md:text-2xl mb-10 opacity-80 max-w-3xl mx-auto font-light leading-relaxed">
          From Web Development to Meta Ads, LexLeeds delivers high-performance digital solutions designed to dominate the market.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <a 
            href="#contact" 
            className="bg-red-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-red-700 hover:-translate-y-1 transition-all shadow-[0_10px_30px_rgba(225,29,72,0.4)]"
          >
            Start Your Project
          </a>
          <a 
            href="#services" 
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all"
          >
            View Services
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 animate-bounce">
        <i className="fas fa-mouse text-2xl"></i>
      </div>
    </section>
  );
};

export default Hero;
