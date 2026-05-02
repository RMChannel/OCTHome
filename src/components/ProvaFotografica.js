import React, { useEffect } from 'react';
import BottomNavBar from './BottomNavBar';
import UsefulLinks from './UsefulLinks';
import Sponsors from './Sponsors';

const TIMELINE_NOTES = [
  'Il tema viene svelato all\'inizio delle Finali.',
  'La foto deve essere scattata tra le vie del Comune di Tolfa.',
  'La prova si svolge in autonomia durante tempi morti e spostamenti delle giornate finali.',
  'Apertura caricamento: ore 08:00 di Domenica 26/04.',
  'Termine ultimo per il caricamento: ore 14:00 di Domenica 26/04.',
  'Periodo di votazione: dalle ore 14:00 alle ore 18:00 di Domenica 26/04.',
];

const ProvaFotografica = ({ setPath }) => {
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
            <span className="material-symbols-outlined text-3xl">photo_camera</span>
          </div>
          <h1 className="text-3xl font-black tracking-tighter uppercase text-white">Prova Fotografica</h1>
        </div>

        {/* Hero Section */}
        <section>
          <div className="relative rounded-[2rem] overflow-hidden aspect-video shadow-2xl group">
            <img 
              alt="Photography event" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          </div>
        </section>

        {/* Regolamento & Info Section */}
        <section className="space-y-4">
          <div className="bg-surface-container rounded-3xl p-6 border border-white/5 shadow-lg">
            <div className="flex items-center gap-3 mb-4 text-primary">
              <span className="material-symbols-outlined">info</span>
              <h2 className="text-xl font-bold tracking-tight uppercase">Regolamento</h2>
            </div>
            <div className="space-y-4 text-on-surface-variant">
              <p className="text-sm leading-relaxed">
                La prova fotografica prevede la creazione di un'immagine catturata tra le vie del
                suggestivo Comune di Tolfa, in risposta al tema comunicato ai partecipanti dal
                Comitato Organizzativo all'inizio delle Finali. Non è necessario disporre di attrezzature
                fotografiche di alto livello; perfino uno smartphone di ultima generazione si rivelerà
                adeguato.
              </p>
              <p className="text-sm leading-relaxed">
                La giuria valuterà criteri quali l'originalità, la rilevanza rispetto al tema
                proposto, nonché il sapiente utilizzo di luci, contrasti ed ombre. Ciascuna fotografia
                sarà oggetto di valutazione da parte di una commissione di rappresentanti del
                Comitato Organizzativo, che attribuirà un punteggio variante da 0 a 5.
              </p>
              <p className="text-sm leading-relaxed">
                Ogni squadra, inoltre, dovrà votare mediante televoto quella che ritiene essere la
                migliore fotografia <b>dalle ore 14:00 alle ore 18:00 di Domenica 26/04</b>. È consentito votare qualsiasi fotografia, ad eccezione della propria
                e di quelle scattate dalle squadre provenienti dal proprio Istituto. I risultati del televoto
                delle squadre verranno aggregati separatamente; sarà concesso 1 punto in classifica
                generale alla squadra la cui fotografia sarà stata la più votata dalle squadre finaliste.
              </p>

              <div className="h-px bg-white/5 my-2"></div>

              <p className="text-sm leading-relaxed">
                Per partecipare, è necessario caricare la propria foto utilizzando il link riportato di seguito <b>dalle ore 08:00 alle ore 14:00 di Domenica 26/04</b>.
              </p>
              <div className="bg-background/50 p-4 rounded-2xl border border-white/5">
                <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Credenziali</p>
                <p className="text-sm italic">
                  Le credenziali di accesso verranno inviate via mail direttamente al capitano della squadra.
                </p>
              </div>
              <p className="text-sm leading-relaxed">
                In caso di problemi tecnici, contattaci tramite il menu di assistenza in fondo alla pagina.
              </p>
            </div>
          </div>
        </section>

        {/* Sezione Programmazione Dettagliata */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1 h-6 bg-primary rounded-full"></span>
            <h2 className="text-xl font-bold tracking-tight uppercase">Programmazione Dettagliata</h2>
          </div>
          <div className="bg-surface-container rounded-3xl p-6 border border-white/5 shadow-lg space-y-3">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">Indicazioni dal PDF Programmazione Dettagliata</p>
            {TIMELINE_NOTES.map((note) => (
              <p key={note} className="text-sm text-on-surface-variant leading-relaxed">
                - {note}
              </p>
            ))}
          </div>
        </section>

        {/* Upload Link Section */}
        <section>
          <a 
            href="https://gare-oct.run.place/votazione-fotografica"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-primary rounded-3xl p-5 flex items-center justify-between shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] hover:scale-[1.02] transition-all decoration-none"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white text-2xl">
                <span className="material-symbols-outlined">cloud_upload</span>
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight uppercase text-white block">Carica la Foto</span>
                <span className="text-[10px] text-white/70 font-bold uppercase tracking-widest">Link per l'invio</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-white">open_in_new</span>
          </a>
        </section>

        {/* Accordion: Link Utili & Assistenza */}
        <UsefulLinks setPath={setPath} />
        <Sponsors />
      </main>

      {/* BottomNavBar */}
      <BottomNavBar setPath={setPath} activeTab="prove" />
    </div>
  );
};

export default ProvaFotografica;
