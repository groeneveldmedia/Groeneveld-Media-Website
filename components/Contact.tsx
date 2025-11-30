import React, { useEffect } from 'react';
import { Calendar, Clock, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  // Load the Growzy embed script when component mounts
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://link.growzy.io/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Clean up script on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <section id="contact" className="py-24 bg-brand-900 relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Left Side: Copy (40% width) */}
          <div className="p-8 md:p-10 md:w-2/5 bg-slate-50 border-r border-gray-100 flex flex-col justify-start">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Klaar voor constante groei zonder chaos?</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Plan een telefonisch strategiegesprek. In 15–20 minuten kijken we of jouw bedrijf geschikt is voor De Autopiloot Methode en hoe we binnen 90 dagen rust, overzicht en voorspelbare groei kunnen creëren — zonder tijd met familie, gezin of vrienden op te offeren.
            </p>
            
            <div className="space-y-5 mt-auto md:mt-0">
              <div className="flex items-center gap-4 text-slate-700">
                <div className="bg-brand-100 p-2.5 rounded-lg text-brand-900 flex-shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <p className="font-semibold text-base">Duur</p>
                  <p className="text-sm text-slate-600">15–20 minuten (telefonisch)</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-slate-700">
                <div className="bg-brand-100 p-2.5 rounded-lg text-brand-900 flex-shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="font-semibold text-base">Locatie</p>
                  <p className="text-sm text-slate-600">Telefonisch</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Embed Container (60% width) */}
          <div className="p-6 md:p-10 md:w-3/5 flex flex-col">
            <h3 className="text-xl font-bold text-slate-900 mb-6 px-2">Plan jouw telefonische strategiesessie</h3>
            
            <div className="flex-grow w-full bg-white rounded-lg overflow-hidden">
               <iframe
                  src="https://link.growzy.io/widget/form/iaztTc9dIGtB9rngUbcJ"
                  style={{ width: '100%', height: '600px', border: 'none', borderRadius: '3px' }}
                  id="inline-iaztTc9dIGtB9rngUbcJ" 
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="1. Telefoongesprek met Bart"
                  data-height="593"
                  data-layout-iframe-id="inline-iaztTc9dIGtB9rngUbcJ"
                  data-form-id="iaztTc9dIGtB9rngUbcJ"
                  title="1. Telefoongesprek met Bart"
              />
            </div>

            <p className="text-xs text-center text-slate-400 mt-6 font-medium">Geen verplichtingen. Geen verkooppraat. Vol = vol.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;