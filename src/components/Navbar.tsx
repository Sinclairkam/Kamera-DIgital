import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MessageSquareCode } from 'lucide-react';

interface NavbarProps {
  onConsultationClick: () => void;
}

export default function Navbar({ onConsultationClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Showcase', href: '#portfolio' },
    { name: 'Packages', href: '#pricing' },
    { name: 'Our Process', href: '#process' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav 
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0B0F19]/85 backdrop-blur-md border-b border-slate-800 py-4 shadow-lg shadow-slate-950/20' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <a 
            href="#" 
            onClick={(e) => handleLinkClick(e, '#')}
            className="flex items-center space-x-2.5 group focus:outline-none"
            id="brand-logo"
          >
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 group-hover:border-cyan-400/50 transition-colors duration-300">
              <MessageSquareCode className="w-5 h-5 text-cyan-400" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white font-sans">
              Sinclair <span className="text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">Kamera</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1" id="desktop-menu">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3.5 py-2 text-sm font-medium text-slate-400 hover:text-white rounded-lg hover:bg-slate-900/60 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Consultation Call to Action */}
          <div className="hidden lg:block">
            <button
              onClick={onConsultationClick}
              id="nav-cta-btn"
              className="bg-gradient-to-r from-[#00D2FF] to-[#3B82F6] text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-cyan-500/20 active:scale-95 hover:shadow-cyan-500/40 transition-all text-xs uppercase tracking-wider cursor-pointer"
            >
              Get Free Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800 transition-all focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div 
          id="mobile-nav-panel" 
          className="lg:hidden absolute top-full left-0 right-0 bg-[#0B0F19]/95 backdrop-blur-xl border-b border-slate-800 py-6 px-4 space-y-3 shadow-2xl animate-fade-in-up"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="block px-4 py-3 text-base font-medium text-slate-300 hover:text-white rounded-xl hover:bg-[#161F30] transition-all"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-800 px-4">
            <button
              onClick={() => {
                setIsOpen(false);
                onConsultationClick();
              }}
              id="mobile-nav-cta"
              className="w-full flex items-center justify-center px-5 py-3.5 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#00D2FF] to-[#3B82F6] hover:shadow-lg transition-all"
            >
              Get Free Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
