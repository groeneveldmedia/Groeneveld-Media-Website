import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Calculator as CalcIcon } from 'lucide-react';

const Calculator: React.FC = () => {
  const [currentRevenue, setCurrentRevenue] = useState<number>(20000);
  const [desiredRevenue, setDesiredRevenue] = useState<number>(50000);
  const [currentHours, setCurrentHours] = useState<number>(60);
  const [desiredHours, setDesiredHours] = useState<number>(32);

  const [yearlyExtra, setYearlyExtra] = useState(0);
  const [hoursSaved, setHoursSaved] = useState(0);

  useEffect(() => {
    // Simple logic: Difference * 12 months
    const extra = Math.max(0, (desiredRevenue - currentRevenue) * 12);
    // Difference * 52 weeks
    const saved = Math.max(0, (currentHours - desiredHours) * 52);
    
    setYearlyExtra(extra);
    setHoursSaved(saved);
  }, [currentRevenue, desiredRevenue, currentHours, desiredHours]);

  const data = [
    { name: 'Huidige Omzet', value: currentRevenue, type: 'current' },
    { name: 'Gewenste Omzet', value: desiredRevenue, type: 'desired' },
  ];

  return (
    <section id="calculator" className="py-20 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 text-brand-900 font-semibold mb-4 bg-brand-50 px-3 py-1 rounded-full">
              <CalcIcon size={18} />
              <span>De kosten van chaos</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Wat kost stilstand jou?</h2>
            <p className="text-slate-600 mb-8">
              Veel vakbedrijven verliezen ongemerkt duizenden euro’s per maand door gemiste aanvragen, slechte opvolging en chaos. Bereken jouw echte verlies én wat De Autopiloot Methode kan opleveren.
            </p>

            <div className="space-y-6">
              {/* Inputs */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Huidige Maandomzet (€)</label>
                  <input 
                    type="number" 
                    value={currentRevenue}
                    onChange={(e) => setCurrentRevenue(Number(e.target.value))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Gewenste Maandomzet (€)</label>
                  <input 
                    type="number" 
                    value={desiredRevenue}
                    onChange={(e) => setDesiredRevenue(Number(e.target.value))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Uren per week nu</label>
                  <input 
                    type="number" 
                    value={currentHours}
                    onChange={(e) => setCurrentHours(Number(e.target.value))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Gewenste uren per week</label>
                  <input 
                    type="number" 
                    value={desiredHours}
                    onChange={(e) => setDesiredHours(Number(e.target.value))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-xl font-medium text-slate-300 mb-8">Rust & Winst (per jaar)</h3>
            
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <p className="text-sm text-slate-400 mb-1">Extra Omzet</p>
                <p className="text-3xl lg:text-4xl font-bold text-green-400">
                  € {yearlyExtra.toLocaleString('nl-NL')}
                </p>
                <p className="text-xs text-slate-500 mt-1">door voorspelbaarheid</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Tijd die je terugwint</p>
                <p className="text-3xl lg:text-4xl font-bold text-blue-400">
                  {hoursSaved.toLocaleString('nl-NL')} uur
                </p>
                <p className="text-xs text-slate-500 mt-1">Rust & overzicht</p>
              </div>
            </div>

            <div className="h-48 w-full mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" barSize={20}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.type === 'current' ? '#64748b' : '#22c55e'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <p className="text-sm text-slate-400 italic border-t border-slate-700 pt-4">
              * Groei zonder opoffering van vrije tijd is onze standaard.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Calculator;