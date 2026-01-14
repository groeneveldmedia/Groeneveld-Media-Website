import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
            <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-brand-900' : 'text-brand-950'}`}>
              GROENEVELD MEDIA<span className="text-brand-500">.</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('aanbod')} className="text-sm font-medium text-slate-600 hover:text-brand-900 transition-colors">
              Aanbod
            </button>
            <button onClick={() => scrollToSection('calculator')} className="text-sm font-medium text-slate-600 hover:text-brand-900 transition-colors">
              ROI Calculator
            </button>
            <button onClick={() => scrollToSection('resultaten')} className="text-sm font-medium text-slate-600 hover:text-brand-900 transition-colors">
              Resultaten
            </button>
            <Button variant="primary" size="sm" onClick={() => scrollToSection('contact')}>
              Groei Starten <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 p-4 flex flex-col gap-4 shadow-xl">
          <button onClick={() => scrollToSection('aanbod')} className="text-left text-base font-medium text-slate-600 py-2">
            Aanbod
          </button>
          <button onClick={() => scrollToSection('calculator')} className="text-left text-base font-medium text-slate-600 py-2">
            ROI Calculator
          </button>
          <button onClick={() => scrollToSection('resultaten')} className="text-left text-base font-medium text-slate-600 py-2">
            Resultaten
          </button>
          <Button variant="primary" fullWidth onClick={() => scrollToSection('contact')}>
            Groei Starten
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;