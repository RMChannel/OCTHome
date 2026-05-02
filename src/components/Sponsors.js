import React from 'react';

const Sponsors = () => {
  return (
    <section className="mb-6">
      <details className="group bg-surface-container rounded-2xl border border-outline-variant overflow-hidden" open>
        <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-surface-container-high transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">handshake</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">I nostri Sponsor</span>
          </div>
          <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-on-surface-variant">expand_more</span>
        </summary>
        <div className="p-5 border-t border-outline-variant">
          <div className="sponsor-group" style={{ marginTop: 0 }}>
            <h3 className="sponsor-subtitle" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>MEDIA PARTNER</h3>
            <div className="sponsor-logo-container">
              <a href="https://www.raiscuola.rai.it/" target="_blank" rel="noopener noreferrer">
                <img src="/sponsor/raiscuola.png" alt="Rai Scuola" className="sponsor-logo" />
              </a>
            </div>
          </div>
        </div>
      </details>
    </section>
  );
};

export default Sponsors;
