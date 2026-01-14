import React from 'react';
import { Facebook, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold text-white tracking-tight block mb-4">
              GROENEVELD MEDIA<span className="text-brand-500">.</span>
            </span>
            <p className="max-w-xs text-sm leading-relaxed mb-6">
              Wij helpen vakbedrijven groeien met rust én voorspelbaarheid — zonder hun privéleven op te offeren.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigatie</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => document.getElementById('aanbod')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-brand-500 transition-colors">Aanbod</button></li>
              <li><button onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-brand-500 transition-colors">Rekentool</button></li>
              <li><button onClick={() => document.getElementById('resultaten')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-brand-500 transition-colors">Resultaten</button></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Blogs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-500 transition-colors">Gratis E-book</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Facebook Community</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Privacybeleid</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Algemene Voorwaarden</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Groeneveld Media. Alle rechten voorbehouden.</p>
          <div className="flex gap-2 mt-4 md:mt-0 items-center">
            <Mail size={14} />
            <a href="mailto:info@groeneveldmedia.nl" className="hover:text-white">info@groeneveldmedia.nl</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;