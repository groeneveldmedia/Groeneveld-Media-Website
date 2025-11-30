import React from 'react';
import { AlertTriangle, TrendingUp } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
            Ben jij vakman... of brandweerman?
          </h2>
          <p className="text-lg text-slate-600">
            De meeste vakbedrijven worden geleid door brandweermannen: elke dag achter problemen aan.
            Wij helpen je terug naar het vakmanschap: rust, controle en voorspelbare groei.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          {/* The Pain */}
          <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-red-100 p-3 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-red-900">De Brandweerman (Nu)</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <span className="text-red-500 mt-1">✕</span>
                <p className="text-slate-700">Je agenda wordt bepaald door de waan van de dag en urgente problemen.</p>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-red-500 mt-1">✕</span>
                <p className="text-slate-700">Je offert tijd met je gezin op om gaten in de planning of personeelstekorten te dichten.</p>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-red-500 mt-1">✕</span>
                <p className="text-slate-700">Leads komen willekeurig binnen en zijn vaak koopjesjagers die jouw tijd verdoen.</p>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-red-500 mt-1">✕</span>
                <p className="text-slate-700">Je werkt hard, maar aan het eind van de maand vraag je je af waar de groei blijft.</p>
              </li>
            </ul>
          </div>

          {/* The Desire */}
          <div className="bg-brand-50 rounded-2xl p-8 border border-brand-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-brand-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-brand-700" />
              </div>
              <h3 className="text-xl font-bold text-brand-900">De Autopiloot Methode</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <span className="text-brand-500 mt-1">✓</span>
                <p className="text-slate-700">Een systeem dat 24/7 draait en klanten kwalificeert terwijl jij slaapt of werkt.</p>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-500 mt-1">✓</span>
                <p className="text-slate-700">Alleen nog afspraken met serieuze klanten die jouw kwaliteit waarderen.</p>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-500 mt-1">✓</span>
                <p className="text-slate-700">Voorspelbare instroom van personeel, zodat je nooit meer "nee" hoeft te verkopen.</p>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-brand-500 mt-1">✓</span>
                <p className="text-slate-700">Je wint je vrijheid terug. Avonden en weekenden zijn weer voor jou.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;