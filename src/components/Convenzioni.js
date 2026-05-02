import React from 'react';
import BottomNavBar from './BottomNavBar';

const Convenzioni = ({ setPath }) => {
  const photos = [
    '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg', '11.jpg', '12.jpg'
  ];

  return (
    <div className="bg-background text-on-background min-h-screen pb-24 font-body">
      <main className="pt-8 px-4 max-w-lg mx-auto space-y-5 pb-40">
        <section className="bg-surface-container rounded-3xl p-5 border border-white/10 relative">
          <button 
            className="absolute left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white active:scale-90 transition-transform"
            onClick={() => {
              window.history.pushState({}, '', '/mappa-luoghi');
              setPath('/mappa-luoghi');
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <div className="pl-14">
            <p className="text-[10px] tracking-[0.2em] uppercase text-tertiary font-black">Tolfa</p>
            <h1 className="text-2xl font-black text-white tracking-tight">Convenzioni</h1>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6">
          {photos.map((photo, index) => (
            <div key={index} className="bg-surface-container rounded-3xl overflow-hidden border border-white/10 shadow-xl">
              <img 
                src={`/foto/convenzioni/${photo}`} 
                alt={`Convenzione ${photo}`} 
                className="w-full h-auto block"
                loading="lazy"
              />
            </div>
          ))}
        </section>
      </main>

      <BottomNavBar setPath={setPath} activeTab="luoghi" />
    </div>
  );
};

export default Convenzioni;
