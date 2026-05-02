import React, { useEffect } from 'react';
import './Info.css';
import foto from './foto.png';

const Info = ({ setPath }) => {
  useEffect(() => {
    fetch('/api/visit', { method: 'POST' })
      .catch(err => console.error('Error reporting visit:', err));
  }, []);

  return (
    <div className="info-page">
      <header className="info-header">
        <button className="back-arrow" onClick={() => {
          window.history.pushState({}, '', '/');
          setPath('/');
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h1 className="header-title">Seleziona la Fase</h1>
      </header>

      <main className="info-content">
        {/* Card 1: FINALI */}
        <div className="phase-card active">
          <div className="card-image-container">
            <img
                src="https://www.vignaclarablog.it/wp-content/uploads/2016/03/Tolfa2.jpg"
                alt="Finali"
                className="card-image"
            />
            <div className="active-dot"></div>
          </div>
          <div className="card-body">
            <div className="badge-container">
              <span className="badge fase-attiva">FASE ATTIVA</span>
            </div>
            <h2 className="phase-title">FINALI</h2>
            <p className="phase-description">
              Esplora il programma, la mappa e tutte le prove delle Finali Nazionali a Tolfa.
            </p>
            <button className="selection-button" onClick={() => {
              window.history.pushState({}, '', '/finale');
              setPath('/finale');
            }}>
              Esplora Finali 
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>
        {/* Card 2: SEMIFINALI */}
        <div className="phase-card">
          <div className="card-image-container">
            <img
                src={foto}
                alt="Semifinali"
                className="card-image"
            />
          </div>
          <div className="card-body">
            <div className="badge-container">
              <span className="badge">FASE PRECEDENTE</span>
            </div>
            <h2 className="phase-title">SEMIFINALI</h2>
            <p className="phase-description">
              Seleziona la tua sede e scopri tutto ciò che c'è da sapere sulle semifinali.
            </p>
            <button className="selection-button" onClick={() => {
              window.history.pushState({}, '', '/semifinale');
              setPath('/semifinale');
            }}>
              Inizia Selezione 
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>          
          </div>
        </div>
      </main>
    </div>
  );
};

export default Info;