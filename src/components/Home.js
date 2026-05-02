import React from 'react';

const Home = ({ setPath }) => {
  return (
    <div className="App">
      <header className="header">
        <h1 className="title">OCTHome</h1>
        <p className="subtitle">Il tuo portale per tutte le WebApp OCT</p>
      </header>

      <div className="app-grid">

        {/* Info Card - Link to /info */}
        <div className="app-card active" onClick={() => {
          window.history.pushState({}, '', '/info');
          setPath('/info');
        }} style={{ cursor: 'pointer' }}>
          <div className="icon-container">
            {/* Info Icon SVG */}
            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
          <h2 className="card-title">Info</h2>
          <p className="card-desc">Tutte le info sulle finali.</p>
          <div className="status-badge available">Disponibile</div>
        </div>

        {/* Programmazione Card - Link to /programmazione */}
        <div className="app-card active" onClick={() => {
          window.history.pushState({}, '', '/programmazione');
          setPath('/programmazione');
        }} style={{ cursor: 'pointer' }}>
          <div className="icon-container">
            {/* Calendar/Clock Icon SVG */}
            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <h2 className="card-title">Programma</h2>
          <p className="card-desc">Consulta gli orari di tutti gli eventi delle finali.</p>
          <div className="status-badge available">Disponibile</div>
        </div>

        {/* Attivita Extra Card - Link to /attivita-supplementari */}
        <div className="app-card active" onClick={() => {
          window.history.pushState({}, '', '/attivita-supplementari');
          setPath('/attivita-supplementari');
        }} style={{ cursor: 'pointer' }}>
          <div className="icon-container">
            {/* Star Icon SVG */}
            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <h2 className="card-title">Attività Extra</h2>
          <p className="card-desc">Scopri ospiti speciali e attività extra in programma.</p>
          <div className="status-badge available">Disponibile</div>
        </div>

        {/* Caccia al Tesoro Card - Active */}
        <a href="https://gare-oct.run.place/caccia-al-tesoro-tolfa" className="app-card active" style={{ cursor: 'pointer', textDecoration: 'none' }}>
          <div className="icon-container">
            {/* Map/Treasure Icon SVG */}
            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
          </div>
          <h2 className="card-title">Caccia al Tesoro</h2>
          <p className="card-desc">Un'avventura misteriosa ti attende. Preparati a cercare gli indizi!</p>
          <div className="status-badge available">Disponibile</div>
        </a>

        {/* Prova Fotografica Card - Link to /prova-fotografica */}
        <div className="app-card active" onClick={() => {
          window.history.pushState({}, '', '/prova-fotografica');
          setPath('/prova-fotografica');
        }} style={{ cursor: 'pointer' }}>
          <div className="icon-container">
            {/* Camera Icon SVG */}
            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>®
          </div>
          <h2 className="card-title">Prova Fotografica</h2>
          <p className="card-desc">Carica la tua foto creativa per la competizione.</p>
          <div className="status-badge available">Disponibile</div>
        </div>

        {/* Assistenza Card - Link to /assistenza */}
        <div className="app-card active" onClick={() => {
          window.history.pushState({}, '', '/assistenza');
          setPath('/assistenza');
        }} style={{ cursor: 'pointer' }}>
          <div className="icon-container">
            {/* Help/Support Icon SVG */}
            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <line x1="12" y1="7" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <h2 className="card-title">Assistenza</h2>
          <p className="card-desc">Hai problemi? Contattaci direttamente qui.</p>
          <div className="status-badge available">Disponibile</div>
        </div>

        {/* OCTQuiz Card - Active */}
        <a href="https://gare-oct.run.place/octquiz/" className="app-card active">
          <div className="icon-container">
            {/* Brain/Quiz Icon SVG */}
            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
              <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
            </svg>
          </div>
          <h2 className="card-title">OCTQuiz</h2>
          <p className="card-desc">Metti alla prova le tue conoscenze con quiz interattivi e divertenti.</p>
          <div className="status-badge available">Disponibile</div>
        </a>
      </div>

      <div className="sponsors-section">
        <h2 className="section-title">I nostri Sponsor</h2>
        <div className="sponsor-group">
          <h3 className="sponsor-subtitle">MEDIA PARTNER</h3>
          <div className="sponsor-logo-container">
            <a href="https://www.raiscuola.rai.it/" target="_blank" rel="noopener noreferrer">
              <img src="/sponsor/raiscuola.png" alt="Rai Scuola" className="sponsor-logo" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
