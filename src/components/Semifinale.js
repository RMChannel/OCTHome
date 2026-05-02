import React from 'react';
import './Semifinale.css';

const Semifinale = ({ setPath }) => {
  const locations = [
    {
      name: 'BRA',
      image: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Bra-panorama.jpg',
      path: '/bra'
    },
    {
      name: 'CIVITAVECCHIA',
      image: 'https://www.italia.it/content/dam/tdh/it/destinations/lazio/civitavecchia/media/2480X1000_civitavecchia_destination.jpg',
      path: '/civitavecchia'
    },
    {
      name: 'MELFI',
      image: 'https://siviaggia.it/wp-content/uploads/sites/2/2020/02/melfi.jpg',
      path: '/melfi'
    },
    {
      name: 'ENNA',
      image: 'https://www.italia.it/content/dam/tdh/it/interests/sicilia/enna-e-il-lago-di-pergusa/media/1600X1000_enna_lago_pergusa_hero.jpg',
      path: '/enna'
    }
  ];

  return (
    <div className="semifinale-page">
      <header className="semifinale-header">
        <button className="back-arrow" onClick={() => {
          window.history.pushState({}, '', '/info');
          setPath('/info');
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h1 className="header-title">SEMIFINALI</h1>
      </header>

      <main className="semifinale-content">
        <div className="text-center">
          <h2 className="main-title">Seleziona la tua Semifinale</h2>
          <p className="sub-title">Scegli la sede dove gareggerai per accedere alla finale</p>
        </div>

        <div className="location-grid">
          {locations.map((loc, index) => (
            <div
              key={index}
              className="location-card"
              onClick={() => {
                window.history.pushState({}, '', loc.path);
                setPath(loc.path);
              }}
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.8)), url(${loc.image})`
              }}
            >
              <div className="card-content">
                <div className="location-pin">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#2563eb" stroke="none">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3" fill="#0f172a"></circle>
                  </svg>
                </div>
                <h3 className="location-name">{loc.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="info-box">
          <div className="info-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
          </div>
          <p className="info-text">
            Assicurati di selezionare la sede corretta indicata nella tua email di conferma.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Semifinale;