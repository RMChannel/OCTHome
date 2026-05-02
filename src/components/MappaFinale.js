import React from 'react';
import BottomNavBar from './BottomNavBar';

const GENERAL_MAP = {
  id: 'ambienti',
  label: 'Mappa generale',
  description: 'Aule, aree prova e spazi gara',
  mid: '1-VHAmSNfZ2SDfC5UnyLLk5xpMTkLYUw',
};

const MappaFinale = ({ setPath }) => {
  return (
    <div className="bg-background text-on-background min-h-screen pb-24 font-body">
      <main className="pt-8 px-4 max-w-lg mx-auto space-y-5 pb-40">
        <section className="bg-surface-container rounded-3xl p-5 border border-white/10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-tertiary font-black">Tolfa</p>
              <h1 className="text-2xl font-black text-white tracking-tight">Mappa generale</h1>
            </div>
          </div>
          <p className="text-sm text-on-surface-variant mt-2">
            Dentro la mappa trovi i filtri nativi di My Maps.
          </p>
        </section>

        <section className="bg-surface-container rounded-3xl p-3 border border-white/10 overflow-hidden">
          <div className="w-full h-[62vh] min-h-[420px] rounded-2xl overflow-hidden bg-slate-900">
            <iframe
              title={`mappa-${GENERAL_MAP.id}`}
              src={`https://www.google.com/maps/d/embed?mid=${GENERAL_MAP.mid}&ehbc=2E312F`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <BottomNavBar setPath={setPath} activeTab="mappa" />
    </div>
  );
};

export default MappaFinale;
