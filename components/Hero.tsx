import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from './ui/Button';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-50 overflow-hidden">
      {/* Background Decorative Blob */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-[600px] h-[600px] bg-brand-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Column: Copy */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-50 border border-brand-100">
              <span className="text-xs font-semibold tracking-wide uppercase text-brand-900">
                De Autopiloot Methode
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Voorspelbare groei én rust voor jouw vakbedrijf <span className="text-brand-900">— binnen 90 dagen.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 max-w-lg leading-relaxed">
              Stop met chaotische agenda’s, spoedklussen en onvoorspelbare aanvragen. Start met De Autopiloot Methode: het systeem dat klanten én personeel aantrekt terwijl jij tijd hebt voor je gezin.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Plan Strategiegesprek
              </Button>
              <Button variant="secondary" size="lg" onClick={() => document.getElementById('aanbod')?.scrollIntoView({ behavior: 'smooth' })}>
                Bekijk De Methode
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:items-center text-sm text-slate-500 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-brand-500 h-4 w-4" />
                <span>Geen prijs-shoppers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-brand-500 h-4 w-4" />
                <span>Geen stress</span>
              </div>
               <div className="flex items-center gap-2">
                <CheckCircle className="text-brand-500 h-4 w-4" />
                <span>Geen extra werk</span>
              </div>
            </div>
          </div>

          {/* Right Column: Image/Visual */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
              <img 
                src="https://picsum.photos/seed/construction/800/800" 
                alt="Rust en overzicht in het bedrijf" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="bg-white/95 backdrop-blur rounded-lg p-4 shadow-lg max-w-xs">
                  <p className="font-semibold text-slate-900 mb-1">Resultaat</p>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-brand-900">100%</span>
                    <span className="text-sm text-slate-500 mb-1">controle & rust</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative dots */}
            <div className="absolute -bottom-6 -left-6 grid grid-cols-3 gap-2">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-brand-200" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;