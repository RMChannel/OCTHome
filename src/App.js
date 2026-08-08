import React, { useState, useEffect } from 'react';
import './App.css';
import Home from './components/Home';
import Info from './components/Info';
import Stats from './components/Stats';
import Semifinale from './components/Semifinale';
import SemifinaleDettaglio from './components/SemifinaleDettaglio';
import Finale from './components/Finale';
import ParlateciDi from './components/ParlateciDi';
import ProvaTalento from './components/ProvaTalento';
import Cortometraggi from './components/Cortometraggi';
import StaffettaCultura from './components/StaffettaCultura';
import Battle from './components/Battle';
import ProvaFotografica from './components/ProvaFotografica';
import Assistenza from './components/Assistenza';
import MappaFinale from './components/MappaFinale';
import MappaLuoghiInteresse from './components/MappaLuoghiInteresse';
import Convenzioni from './components/Convenzioni';
import Programmazione from './components/Programmazione';
import AttivitaSupplementari from './components/AttivitaSupplementari';

function App() {
  const [path, setPath] = useState(window.location.pathname);

  const navigate = (nextPath) => {
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
  };

  useEffect(() => {
    const handleLocationChange = () => {
      setPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  const detailPaths = ['/bra', '/civitavecchia', '/melfi', '/enna'];

  let content;
  if (path === '/info') {
    content = <Info setPath={setPath} />;
  } else if (path === '/assistenza') {
    content = <Assistenza setPath={setPath} />;
  } else if (path === '/stats') {
    content = <Stats setPath={setPath} />;
  } else if (path === '/semifinale') {
    content = <Semifinale setPath={setPath} />;
  } else if (path === '/finale') {
    content = <Finale setPath={setPath} />;
  } else if (path === '/parlatecidi') {
    content = <ParlateciDi setPath={setPath} />;
  } else if (path === '/prova-talento') {
    content = <ProvaTalento setPath={setPath} />;
  } else if (path === '/prova-fotografica') {
    content = <ProvaFotografica setPath={setPath} />;
  } else if (path === '/cortometraggi') {
    content = <Cortometraggi setPath={setPath} />;
  } else if (path === '/staffetta-cultura') {
    content = <StaffettaCultura setPath={setPath} />;
  } else if (path === '/battle') {
    content = <Battle setPath={setPath} />;
  } else if (path === '/mappa') {
    content = <MappaFinale setPath={setPath} />;
  } else if (path === '/mappa-luoghi') {
    content = <MappaLuoghiInteresse setPath={setPath} />;
  } else if (path === '/convenzioni') {
    content = <Convenzioni setPath={setPath} />;
  } else if (path === '/programmazione') {
    content = <Programmazione setPath={setPath} />;
  } else if (path === '/attivita-supplementari') {
    content = <AttivitaSupplementari setPath={setPath} />;
  } else if (detailPaths.includes(path)) {
    content = <SemifinaleDettaglio setPath={setPath} cityPath={path} />;
  } else {
    content = <Home setPath={setPath} />;
  }

  const isHome = !['/info', '/assistenza', '/stats', '/semifinale', '/finale', '/parlatecidi', '/prova-talento', '/prova-fotografica', '/cortometraggi', '/staffetta-cultura', '/battle', '/mappa', '/mappa-luoghi', '/convenzioni', '/programmazione', '/attivita-supplementari', ...detailPaths].includes(path);

  useEffect(() => {
    if (isHome) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
    // Cleanup to ensure we don't leave the class if component unmounts
    return () => {
      document.body.classList.remove('light-mode');
    };
  }, [isHome]);

  return (
    <div className={`app-container ${isHome ? 'home-layout' : ''}`}>
      {content}
      <footer className="main-footer">
        Made by <a href="https://github.com/roberto-cito" target="_blank" rel="noopener noreferrer">Cito Roberto</a>
      </footer>
    </div>
  );
}

export default App;
