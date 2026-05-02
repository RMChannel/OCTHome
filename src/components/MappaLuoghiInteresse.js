import React from 'react';
import BottomNavBar from './BottomNavBar';

const POI_MAP = {
  id: 'luoghi',
  label: "Mappa luoghi d'interesse",
  description: 'Punti utili, ritrovi e servizi',
  mid: '1n3daym6o0mmc7-fJf7zfKBLUx9j0QL4',
};

const MappaLuoghiInteresse = ({ setPath }) => {
  return (
    <div className="bg-background text-on-background min-h-screen pb-24 font-body">
      <main className="pt-8 px-4 max-w-lg mx-auto space-y-5 pb-40">
        <section className="bg-surface-container rounded-3xl p-5 border border-white/10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-tertiary font-black">Tolfa</p>
              <h1 className="text-2xl font-black text-white tracking-tight">Mappa luoghi d'interesse</h1>
            </div>
          </div>
          <p className="text-sm text-on-surface-variant mt-2">
            Dentro la mappa trovi i filtri nativi di My Maps.
          </p>
        </section>

        <section 
          className="bg-surface-container rounded-3xl p-5 border border-white/10 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform"
          onClick={() => {
            window.history.pushState({}, '', '/convenzioni');
            setPath('/convenzioni');
          }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Convenzioni</h2>
              <p className="text-xs text-on-surface-variant">Vedi tutte le attività convenzionate</p>
            </div>
          </div>
          <svg className="text-on-surface-variant" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </section>

        <section className="bg-surface-container rounded-3xl p-3 border border-white/10 overflow-hidden">
          <div className="w-full h-[62vh] min-h-[420px] rounded-2xl overflow-hidden bg-slate-900">
            <iframe
              title={`mappa-${POI_MAP.id}`}
              src={`https://www.google.com/maps/d/embed?mid=${POI_MAP.mid}&ehbc=2E312F`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <BottomNavBar setPath={setPath} activeTab="luoghi" />
    </div>
  );
};

export default MappaLuoghiInteresse;
