
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col">
          <div className="flex items-center text-2xl md:text-3xl font-bold tracking-tight">
            <span className={scrolled ? 'text-black' : 'text-white'}>Lex</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-red-900">Leeds</span>
          </div>
          <div className={`text-[10px] uppercase tracking-[0.2em] font-bold border-t mt-1 pt-0.5 ${scrolled ? 'text-slate-500 border-slate-200' : 'text-white/70 border-white/20'}`}>
            Legal & Digital Solutions
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className={`font-medium transition-colors ${scrolled ? 'text-slate-700 hover:text-red-600' : 'text-white hover:text-red-400'}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={`fas ${isMenuOpen ? 'fa-times text-red-600' : scrolled ? 'fa-bars text-black' : 'fa-bars text-white'}`}></i>
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 overflow-hidden transition-all duration-300 shadow-xl ${isMenuOpen ? 'max-h-96 py-6' : 'max-h-0'}`}>
        <ul className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-slate-800 text-lg font-medium hover:text-red-600"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
