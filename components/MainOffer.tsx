import React from 'react';
import { Users, Briefcase, Settings, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

const OfferCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}> = ({ icon, title, description, features }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
    <div className="bg-slate-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-brand-900">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 mb-6 flex-grow">{description}</p>
    <ul className="space-y-3 mt-auto">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-center text-sm text-slate-700">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mr-3" />
          {feature}
        </li>
      ))}
    </ul>
  </div>
);

const MainOffer: React.FC = () => {
  return (
    <section id="aanbod" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-500 font-semibold tracking-wide uppercase text-sm mb-2">
            De Autopiloot Methode
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Één systeem dat 24/7 draait, terwijl jij leeft.
          </h3>
          <p className="text-slate-300 text-lg">
            De Autopiloot Methode bestaat uit 3 motoren die zorgen voor constante groei, zonder dat het jou extra tijd kost.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <OfferCard 
            icon={<Users size={32} />}
            title="1. Klantenmachine"
            description="Genereer high-ticket leads op de automatische piloot. Wij filteren de gelukzoekers eruit zodat jij alleen met serieuze klanten spreekt."
            features={[
              "High-ticket aanvragen",
              "Automatische filtering",
              "Geen prijs-shoppers"
            ]}
          />
          <OfferCard 
            icon={<Briefcase size={32} />}
            title="2. Personeelmachine"
            description="Trek de beste vakmensen uit jouw regio aan — zelfs als ze niet actief zoeken."
            features={[
              "Beste vakmensen uit de regio",
              "Zelfs als ze niet actief zoeken",
              "Automatische selectie"
            ]}
          />
          <OfferCard 
            icon={<Settings size={32} />}
            title="3. Automatisering"
            description="Laat technologie het zware werk doen. Alle opvolging, intake, planning en kwalificatie gaat automatisch."
            features={[
              "Opvolging & intake 100% automatisch",
              "Agenda-automatisering",
              "Jij wint tijd terug"
            ]}
          />
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block p-1 rounded-full bg-white/10 backdrop-blur mb-8">
            <div className="bg-slate-900 px-6 py-2 rounded-full border border-slate-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-medium text-slate-300">90 Dagen Resultaatgarantie — Geen groei? Wij werken 270 dagen gratis door.</span>
            </div>
          </div>
          
          <br />
          
          <Button variant="primary" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Plan Strategiegesprek <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MainOffer;