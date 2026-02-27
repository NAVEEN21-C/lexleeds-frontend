
import React from 'react';

const Services: React.FC = () => {
  const services = [
    { title: 'Web Developing', icon: 'fa-code', desc: 'Custom responsive websites built for conversion and speed.' },
    { title: 'Meta Ads', icon: 'fa-bullhorn', desc: 'High-ROI Facebook and Instagram advertising campaigns.' },
    { title: 'SEO', icon: 'fa-search', desc: 'Dominating search results with advanced optimization strategies.' },
    { title: 'SMM', icon: 'fa-share-nodes', desc: 'Strategic Social Media Marketing to build brand authority.' },
    { title: 'Video Editing', icon: 'fa-video', desc: 'Professional storytelling through cinematic video production.' },
    { title: 'Designing', icon: 'fa-pen-nib', desc: 'World-class UI/UX and brand identity design.' },
    { title: 'Social Media', icon: 'fa-hashtag', desc: 'End-to-end management of your social presence.' },
    { title: 'Content Writing', icon: 'fa-feather', desc: 'Engaging, SEO-optimized copy that speaks to your audience.' },
    { title: 'Google My Business', icon: 'fa-location-dot', desc: 'Local SEO to put your business on the map literally.' },
    { title: 'Data Analytics', icon: 'fa-chart-pie', desc: 'Data-driven insights to optimize your marketing performance.' },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-4">Our <span className="text-red-600">Premium</span> Services</h2>
          <div className="w-24 h-1.5 bg-red-600 mx-auto mb-6"></div>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions tailored for the modern era. We don't just provide services; we drive results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-red-100 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 flex flex-col items-center text-center cursor-default"
            >
              <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:bg-red-600 group-hover:text-white group-hover:rotate-6 transition-all duration-300">
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-red-600 transition-colors">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
