
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <div className="flex flex-col items-center mb-12">
          <div className="text-3xl font-bold mb-2">
            <span>Lex</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-red-700">Leeds</span>
          </div>
          <p className="text-white/40 text-sm tracking-widest uppercase mb-8">Digital Solutions for the Modern World</p>
          <div className="flex gap-8 text-white/60">
            <a href="#home" className="hover:text-red-500 transition-colors">Home</a>
            <a href="#services" className="hover:text-red-500 transition-colors">Services</a>
            <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/30">
          <p>&copy; {new Date().getFullYear()} LexLeeds Digital Solutions. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="https://www.facebook.com/share/1Ddg6gHr3Y/?mibextid=wwXIfr" target="_blank" className="hover:text-white transition-colors"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/lexleeds?igsh=MWlwcnB5aDY1NzhuMA%3D%3D&utm_source=qr" target="_blank" className="hover:text-white transition-colors"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
