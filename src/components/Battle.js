import React, { useEffect } from 'react';
import BottomNavBar from './BottomNavBar';
import UsefulLinks from './UsefulLinks';
import Sponsors from './Sponsors';

const LOCATION = {
  name: 'Teatro Claudio',
  lat: 42.1503344,
  lng: 11.9345711,
};

const SCHEDULE = [
  {
    date: 'Giovedi 23 aprile',
    time: '18:00 - 20:15',
    activity: 'Audizioni (categoria Musica)',
    location: 'Teatro Claudio',
  },
  {
    date: 'Venerdi 24 aprile',
    time: '17:45 - 20:00',
    activity: 'Audizioni (categoria Recitazione)',
    location: 'Teatro Claudio',
  },
  {
    date: 'Sabato 25 aprile',
    time: '17:45 - 20:00',
    activity: 'Audizioni (categorie Canto, Danza)',
    location: 'Teatro Claudio',
  },
  {
    date: 'Domenica 26 aprile',
    time: '16:30 - 20:30',
    activity: 'Finali Battle (integrate nella cerimonia conclusiva e premiazioni)',
    location: 'Teatro Claudio',
  },
];

const Battle = ({ setPath }) => {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    return () => {
      document.documentElement.classList.remove('dark');
    };
  }, []);

  return (
    <div className="bg-background text-on-background min-h-screen pb-24 font-body">
      <main className="pt-12 px-4 max-w-lg mx-auto space-y-6 pb-40">
        {/* Page Title */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">swords</span>
          </div>
          <h1 className="text-3xl font-black tracking-tighter uppercase text-white">Battle</h1>
        </div>

        {/* Hero Section */}
        <section>
          <div className="relative rounded-[2rem] overflow-hidden aspect-video shadow-2xl group">
            <img 
              alt="Battle event" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src="/foto/battle.jpg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          </div>
        </section>

        {/* Regolamento Section */}
        <section>
          <a 
            href="https://drive.google.com/file/d/1zMdlLMHfJNPBI_dutbIds4BWx8r-L9gr/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-surface-container rounded-3xl p-5 flex items-center justify-between border border-white/5 hover:bg-surface-container-high transition-all decoration-none"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-2xl">
                <span className="material-symbols-outlined">description</span>
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight uppercase text-sm text-white block">Regolamento Completo</span>
                <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Clicca per visualizzare il PDF</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary">open_in_new</span>
          </a>
        </section>

        {/* Sezione Mappa - Punto di Ritrovo */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1 h-6 bg-tertiary rounded-full"></span>
            <h2 className="text-xl font-bold tracking-tight uppercase">Raggiungi la Destinazione</h2>
          </div>
          <div className="bg-surface-container rounded-3xl overflow-hidden border border-white/5 shadow-lg">
            {/* Map Embed */}
            <div className="w-full aspect-[4/3] relative">
              <iframe
                title="Mappa Teatro Claudio"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyAa3ZhqHshOTb7aVoyob2l45fMG0FspsaM&q=${LOCATION.lat},${LOCATION.lng}&zoom=17&maptype=roadmap`}
              ></iframe>
            </div>
            {/* Location Info */}
            <div className="p-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary flex-shrink-0 mt-0.5">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <span className="text-white font-bold text-sm block">{LOCATION.name}</span>
                  <span className="text-on-surface-variant text-xs">
                    {LOCATION.lat}, {LOCATION.lng}
                  </span>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${LOCATION.lat},${LOCATION.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary/80 text-white font-bold text-sm uppercase tracking-wider py-3 rounded-2xl transition-all"
              >
                <span className="material-symbols-outlined text-lg">directions</span>
                Ottieni Indicazioni
              </a>
            </div>
          </div>
        </section>

        {/* Sezione Programmazione Dettagliata */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1 h-6 bg-primary rounded-full"></span>
            <h2 className="text-xl font-bold tracking-tight uppercase">Programmazione Dettagliata</h2>
          </div>
          <div className="space-y-3">
            {SCHEDULE.map((item) => (
              <article key={`${item.date}-${item.time}`} className="bg-surface-container rounded-3xl p-5 border border-white/5 shadow-lg space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{item.date}</p>
                <p className="text-lg font-black text-white">{item.time}</p>
                <p className="text-sm text-on-surface">{item.activity}</p>
                <p className="text-xs uppercase tracking-wider text-on-surface-variant">Luogo: {item.location}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Accordion: Link Utili */}
        <UsefulLinks setPath={setPath} />
        <Sponsors />
      </main>

      {/* BottomNavBar */}
      <BottomNavBar setPath={setPath} activeTab="prove" />
    </div>
  );
};

export default Battle;
