import React from 'react';
import { Star } from 'lucide-react';

const Testimonial: React.FC<{
  quote: string;
  author: string;
  role: string;
  result: string;
}> = ({ quote, author, role, result }) => (
  <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col h-full">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-brand-500 text-brand-500" />
      ))}
    </div>
    <p className="text-slate-700 italic mb-6 flex-grow">"{quote}"</p>
    <div>
      <p className="font-bold text-slate-900">{author}</p>
      <p className="text-sm text-slate-500">{role}</p>
      <div className="mt-3 inline-block bg-brand-100 text-brand-800 text-xs font-semibold px-2 py-1 rounded">
        {result}
      </div>
    </div>
  </div>
);

const SocialProof: React.FC = () => {
  return (
    <section id="resultaten" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Resultaten spreken luider</h2>
          <p className="text-slate-600 mt-4">We werken exclusief met ambitieuze vakbedrijven die rust en groei zoeken.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Testimonial 
            quote="Eindelijk rust in mijn agenda. Het systeem draait gewoon door en de aanvragen zijn van topkwaliteit. Ik hoef niet meer achter elke kans aan te jagen."
            author="Jan-Willem Brouwer"
            role="Eigenaar, Brouwer Dak & Onderhoud"
            result="Voorspelbare groei"
          />
          <Testimonial 
            quote="Geen ruis, geen ingewikkelde marketing. Gewoon betere klanten en meer marge. We hoeven niet meer te onderhandelen met prijs-shoppers."
            author="Peter van Vliet"
            role="Directeur, Van Vliet Installatie"
            result="Betere marges"
          />
          <Testimonial 
            quote="De automatisering heeft me mijn avonden teruggegeven. Ik ben weer op tijd thuis voor het eten én kan eindelijk weer sporten. Het werkt gewoon."
            author="Sander Groen"
            role="Hoveniersbedrijf Groen"
            result="Avonden weer vrij"
          />
        </div>

        {/* Logos strip placeholder */}
        <div className="mt-16 pt-8 border-t border-gray-100 grayscale opacity-50 flex flex-wrap justify-center gap-12 items-center">
             <span className="text-xl font-bold text-slate-400">VAKBOUW</span>
             <span className="text-xl font-bold text-slate-400">H&S GROEP</span>
             <span className="text-xl font-bold text-slate-400">DAKEXPERT</span>
             <span className="text-xl font-bold text-slate-400">TUINVISIE</span>
             <span className="text-xl font-bold text-slate-400">INTERIEUR+</span>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;