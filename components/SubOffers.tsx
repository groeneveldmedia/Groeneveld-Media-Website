import React from 'react';
import { Monitor, Smartphone, Check } from 'lucide-react';
import { Button } from './ui/Button';

const SubOffers: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Liever klein beginnen?</h2>
          <p className="text-slate-600">Zet de eerste stap naar voorspelbaarheid met een solide fundament.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Sub Offer 1: Website */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-6">
              <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                <Monitor size={24} />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Performance Website</h3>
            <p className="text-slate-600 mb-6 text-sm">
              Strakke website met één doel: aanvragen van droomklanten.
              Perfect voor vakbedrijven die de eerste stap willen zetten richting voorspelbare groei.
            </p>
            
            <ul className="space-y-3 mb-8">
              {[
                "Conversie-gericht design",
                "Focus op droomklanten",
                "Mobiel perfect leesbaar",
                "Eenvoudig offerte aanvragen",
                "Geen technische zorgen"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-sm text-slate-700">
                  <Check size={16} className="text-blue-500 mr-2" />
                  {item}
                </li>
              ))}
            </ul>
            
            <Button variant="secondary" fullWidth onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Website Aanvragen
            </Button>
          </div>

          {/* Sub Offer 2: Coaching */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-6">
              <div className="bg-purple-50 p-3 rounded-lg text-purple-600">
                <Smartphone size={24} />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Meta Organic Coaching</h3>
            <p className="text-slate-600 mb-6 text-sm">
              Optimaliseer je Facebook & Instagram en bouw aan autoriteit zonder marketingstress.
              Wekelijkse begeleiding, praktische formats, nul gedoe.
            </p>
            
            <ul className="space-y-3 mb-8">
              {[
                "Profiel optimalisatie audit",
                "Praktische content formats",
                "1-op-1 coaching (elke 2 weken)",
                "Wekelijkse groepscall Q&A",
                "Geen marketingstress"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-sm text-slate-700">
                  <Check size={16} className="text-purple-500 mr-2" />
                  {item}
                </li>
              ))}
            </ul>
            
            <Button variant="secondary" fullWidth onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Boek Coaching
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SubOffers;