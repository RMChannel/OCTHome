import React, { useState, useMemo, useEffect } from 'react';
import './SemifinaleDettaglio.css';

const cityData = {
  '/bra': {
    title: 'Semifinale Nord - BRA',
    name: 'Bra',
    mapUrl: '<iframe src="https://www.google.com/maps/d/embed?mid=1V14r6vZcUbbpBbdDUtNHxSDMS0ppil8&ehbc=2E312F" width="640" height="480"></iframe>',
    lat: 44.70,
    lon: 7.85,
    pdfUrl: '/bra.pdf'
  },
  '/civitavecchia': {
    title: 'Semifinale Centro - CIVITAVECCHIA',
    name: 'Civitavecchia',
    mapUrl: '<iframe src="https://www.google.com/maps/d/embed?mid=1nCN0-H2fq9mu4Lhd1sy_4sV6fLKntbQ&ehbc=2E312F" width="640" height="480"></iframe>',
    lat: 42.09,
    lon: 11.79,
    pdfUrl: '/civitavecchia.pdf'
  },
  '/melfi': {
    title: 'Semifinale Sud - MELFI',
    name: 'Melfi',
    mapUrl: '<iframe src="https://www.google.com/maps/d/embed?mid=1-rEppe9uluUVL5_0XthbSH9V3xeWspY&ehbc=2E312F" width="640" height="480"></iframe>',
    lat: 41.00,
    lon: 15.65,
    pdfUrl: '/melfi.pdf'
  },
  '/enna': {
    title: 'Semifinale Isole - ENNA',
    name: 'Enna',
    mapUrl: '<iframe src="https://www.google.com/maps/d/embed?mid=1S5B19_i2i3ESPr9y-Uu9PAu-aLeEeTs&ehbc=2E312F" width="640" height="480"></iframe>',
    lat: 37.57,
    lon: 14.27,
    pdfUrl: '/enna.pdf'
  }
};

const getWeatherIcon = (code) => {
  // WMO Weather interpretation codes (WW)
  if (code === 0) return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  );
  if (code >= 1 && code <= 3) return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.4-1.9-4.3-4.3-4.5-.3-2.6-2.5-4.5-5.2-4.5-2.2 0-4.1 1.3-4.9 3.2C5.3 9.1 4 10.4 4 12c0 2.2 1.8 4 4 4h9.5"></path>
    </svg>
  );
  if (code >= 51 && code <= 67) return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 13v8"></path>
      <path d="M8 13v8"></path>
      <path d="M12 15v8"></path>
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"></path>
    </svg>
  );
  if (code >= 95) return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 11h-6l3-7"></path>
      <path d="M5 13h6l-3 7"></path>
    </svg>
  );
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.4-1.9-4.3-4.3-4.5-.3-2.6-2.5-4.5-5.2-4.5-2.2 0-4.1 1.3-4.9 3.2C5.3 9.1 4 10.4 4 12c0 2.2 1.8 4 4 4h9.5"></path>
    </svg>
  );
};

const WeatherWidgets = ({ lat, lon }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=Europe%2FRome`);
        const data = await response.json();
        setWeatherData(data.daily);
      } catch (error) {
        console.error("Error fetching weather:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [lat, lon]);

  if (loading) return <div className="weather-loading">Caricamento meteo...</div>;
  if (!weatherData) return <div className="weather-loading">Meteo non disponibile</div>;

  const days = ['Venerdì', 'Sabato', 'Domenica'];
  
  return (
    <div className="weather-widgets-list">
      {days.map((day, index) => (
        <div key={day} className="weather-widget-card">
          <div className="weather-info">
            <div className="weather-icon-container">
              {getWeatherIcon(weatherData.weathercode[index])}
            </div>
            <div className="weather-date">
              <span className="day-name">{day}</span>
              <span className="date-val">{new Date(weatherData.time[index]).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })}</span>
            </div>
          </div>
          <div className="weather-temp-container">
            <div className="temp-item">
              <span className="temp-label">Max</span>
              <span className="temp-max">{Math.round(weatherData.temperature_2m_max[index])}°</span>
            </div>
            <div className="temp-item">
              <span className="temp-label">Min</span>
              <span className="temp-min">{Math.round(weatherData.temperature_2m_min[index])}°</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const SemifinaleDettaglio = ({ setPath, cityPath }) => {
  const [expandedSection, setExpandedSection] = useState('orari');

  const currentCity = cityData[cityPath] || cityData['/bra'];

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const memoizedMap = useMemo(() => (
    <div className="map-card">
      <div 
        className="map-iframe-container"
        dangerouslySetInnerHTML={{ __html: currentCity.mapUrl }} 
      />
    </div>
  ), [currentCity.mapUrl]);

  return (
    <div className="detail-page">
      <header className="detail-header">
        <button className="back-arrow" onClick={() => {
          window.history.pushState({}, '', '/semifinale');
          setPath('/semifinale');
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h1 className="header-title">{currentCity.title}</h1>
      </header>

      <main className="detail-content">
        <h2 className="section-title">Punti di interesse</h2>
        {memoizedMap}

        <WeatherWidgets lat={currentCity.lat} lon={currentCity.lon} />

        <div className="accordion-list">
          {/* Regolamento Section */}
          <div className={`accordion-item ${expandedSection === 'regolamento' ? 'expanded' : ''}`}>
            <div className="accordion-header" onClick={() => toggleSection('regolamento')}>
              <div className="accordion-icon regl-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              </div>
              <span className="accordion-title">Regolamento</span>
              <svg className="chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
            <div className="accordion-wrapper">
              <div className="accordion-content regulation-text">
                <h3 style={{ color: 'white', marginBottom: '16px', fontSize: '1.1rem' }}>🏆 REGOLAMENTO SEMIFINALI: GUIDA RAPIDA</h3>
                
                <div className="reg-section">
                  <h4>🆔 Riconoscimento e Registrazione Iniziale</h4>
                  <p>Prima dell'inizio delle prove, durante la fase di accoglienza, tutti i partecipanti devono obbligatoriamente presentarsi muniti di un <strong>documento di identità in corso di validità</strong> in originale (carta d'identità, passaporto o patente).</p>
                  <p className="warning-text"><em>Attenzione: NON sono accettati documenti come tessere sanitarie, codici fiscali, fotocopie di documenti, badge scolastici, abbonamenti ai mezzi pubblici o documenti scaduti.</em></p>
                  <p>L'identificazione è obbligatoria: senza un documento valido non sarà possibile essere ammessi e prendere parte alla competizione.</p>
                </div>

                <div className="reg-section">
                  <h4>📱 Modalità di Svolgimento (App e Smartphone)</h4>
                  <p>Ogni studente svolgerà il proprio test direttamente sul proprio <strong>smartphone</strong> tramite l'applicazione specifica identificata nel regolamento.</p>
                  <p>In caso di malfunzionamento tecnico, verrà fornito allo studente un apposito foglio cartaceo con delle caselle in cui poter inserire le risposte.</p>
                  <p>È fondamentale presentarsi con il dispositivo <strong>sufficientemente carico</strong> per affrontare l'intera durata della prova.</p>
                </div>

                <div className="reg-section">
                  <h4>👥 Struttura della Prova e Materie</h4>
                  <p>Le squadre si sfideranno affrontando <strong>sei test a risposta multipla</strong> (16 quesiti ciascuno).</p>
                  <p>La squadra si divide: ogni test deve essere svolto <strong>individualmente</strong> da un membro diverso.</p>
                  <p>Le materie sono sei: Letteratura Italiana e Internazionale, Educazione Civica, Musica e Arte, Geostoria, Scienze, Logica e Matematica.</p>
                </div>

                <div className="reg-section">
                  <h4>🎒 Materiali Ammessi e Divieti (Attenzione alla calcolatrice!)</h4>
                  <p><strong>Ammesso:</strong> Esclusivamente per la prova di "Logica e Matematica" è consentito utilizzare carta e penna per effettuare i calcoli a mano.</p>
                  <p className="warning-text"><strong>Vietato:</strong> Durante la prova è severamente vietato l'uso di qualsiasi calcolatrice (né fisica, né tramite l'app dello smartphone). È altresì vietato uscire dall'applicazione di gara per navigare su internet, utilizzare altre app, usare smartwatch o consultare libri, appunti e manuali scolastici.</p>
                </div>

                <div className="reg-section">
                  <h4>🎯 Sistema di Punteggio (Come si fanno e si perdono punti)</h4>
                  <p>Il punteggio totale è fondamentale per la qualificazione ed è calcolato in modo rigoroso per ogni singola domanda:</p>
                  <ul style={{ paddingLeft: '20px', margin: '10px 0' }}>
                    <li><strong>Risposta Esatta (+8 punti):</strong> Ad ogni risposta corretta vengono attribuiti 8 punti.</li>
                    <li><strong>Risposta Omessa (0 punti):</strong> I quiz a cui non viene data risposta valgono 0 punti.</li>
                    <li><strong>Risposta Errata (-2 punti):</strong> Per ogni risposta sbagliata vengono decurtati 2 punti dal totale.</li>
                  </ul>
                </div>

                <div className="reg-section">
                  <h4>⚠️ Penalità, Assenze e Bonus</h4>
                  <ul style={{ paddingLeft: '20px', margin: '10px 0' }}>
                    <li><strong>Squadre da 5 elementi:</strong> Un componente svolgerà due prove, ma la squadra subirà una penalizzazione di 10 punti [-10].</li>
                    <li><strong>Squadre da 4 elementi:</strong> Due componenti svolgeranno due prove, ma la squadra subirà una penalizzazione di 20 punti [-20].</li>
                    <li><strong>Meno di 4 elementi:</strong> Non è consentita la partecipazione alle semifinali.</li>
                    <li><strong>Prova non consegnata:</strong> Se una squadra non svolge una delle prove (o non la consegna), le verrà assegnato il punteggio minimo di -32 per quel test.</li>
                    <li><strong>Sanzioni:</strong> Condotte illecite o tentativi di imbroglio comportano l'immediata interruzione della prova e una penalità fissa di -32 punti.</li>
                    <li><strong>Bonus Eccellenze:</strong> Le squadre che totalizzano un punteggio pari o superiore a 500 punti conquistano 3 punti di bonus validi per le finali internazionali.</li>
                  </ul>
                </div>

                <div className="reg-section">
                  <h4>🏅 Qualificazione e Classifiche (Meccanismo di selezione)</h4>
                  <p>L'obiettivo delle semifinali è superare il turno per accedere alle Finali Internazionali. Al termine delle prove verranno stilate tre distinte graduatorie, lette in questo preciso ordine:</p>
                  <ol style={{ paddingLeft: '20px', margin: '10px 0' }}>
                    <li><strong>Graduatoria complessiva di macroarea:</strong> Le prime 6 squadre classificate in ogni macroarea (Nord, Centro, Sud) accedono alla finale.</li>
                    <li><strong>Graduatoria specifica BIENNIO:</strong> All'interno di ogni macroarea, accedono alla finale le prime 2 squadre classificate composte esclusivamente da studenti del biennio.</li>
                    <li><strong>Graduatoria nazionale complessiva:</strong> Le prime 16 squadre classificate a livello nazionale (che non si sono già qualificate tramite le due graduatorie precedenti) ottengono l'accesso alla finale.</li>
                  </ol>
                </div>

                <div className="reg-section">
                  <h4>📌 Limiti per Istituto e Spareggi</h4>
                  <p>Il numero massimo di squadre dello stesso istituto scolastico ammesse alle finali è 3, ma questo limite non conta le squadre qualificate tramite la "quota fissa" del biennio.</p>
                  <p>In caso di parità di punteggio (ex aequo), si qualificherà la squadra con la deviazione standard minore calcolata sulle 6 prove.</p>
                </div>

                <p className="disclaimer"><em>⚠️ DISCLAIMER: Il presente testo è da intendersi esclusivamente come un riassunto rapido e orientativo. Per conoscere tutti i dettagli ufficiali, le norme complete e le casistiche specifiche, è obbligatorio fare riferimento al regolamento completo della competizione.</em></p>
              </div>
            </div>
          </div>

          {/* Orari Section */}
          <div className={`accordion-item ${expandedSection === 'orari' ? 'expanded' : ''}`}>
            <div className="accordion-header" onClick={() => toggleSection('orari')}>
              <div className="accordion-icon time-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <span className="accordion-title">Orari Competizione</span>
              <svg className="chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
            <div className="accordion-wrapper">
              <div className="accordion-content timetable">
                <div className="time-row">
                  <span className="time-label">Registrazioni seguite dai Saluti Istituzionali</span>
                  <span className="time-val">08:00 – 09:30</span>
                </div>
                <div className="time-row">
                  <span className="time-label">Geostoria (storia e geografia mondiale)</span>
                  <span className="time-val">09:30 – 10:30</span>
                </div>
                <div className="time-row">
                  <span className="time-label">Scienze (biologia, chimica, scienze della terra, fisica)</span>
                  <span className="time-val">10:30 – 11:30</span>
                </div>
                <div className="time-row">
                  <span className="time-label">Logica e Matematica (logica, matematica, informatica)</span>
                  <span className="time-val">11:30 – 12:30</span>
                </div>
                <div className="time-row">
                  <span className="time-label">Musica e Arte (prova mista di musica, storia dell’arte – pittura, scultura e architettura – cinema, fotografia)</span>
                  <span className="time-val">12:30 – 13:30</span>
                </div>
                <div className="time-row pause">
                  <span className="time-label">Pausa Pranzo</span>
                  <span className="time-val">13:30 – 14:30</span>
                </div>
                <div className="time-row">
                  <span className="time-label">Letteratura Italiana e Internazionale (prova mista di letteratura in lingua italiana ed inglese)</span>
                  <span className="time-val">14:30 – 15:30</span>
                </div>
                <div className="time-row">
                  <span className="time-label">Educazione civica (educazione civica e finanziaria, politica, attualità, istituzioni)</span>
                  <span className="time-val">15:30 – 16:30</span>
                </div>
                <div className="time-row">
                  <span className="time-label">Elaborazione dati</span>
                  <span className="time-val">16:30 – 17:30</span>
                </div>
                <div className="time-row">
                  <span className="time-label">Pubblicazione della classifica</span>
                  <span className="time-val">17:30 – in poi</span>
                </div>
                
                <div style={{ marginTop: '24px' }}>
                  <a 
                    href={currentCity.pdfUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="cta-link pdf-link"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <path d="M12 18v-6"></path>
                      <path d="M8 15h8"></path>
                    </svg>
                    Scarica la mappa della Sala/Teatro con i posti assegnati per ogni squadra (PDF)
                  </a>
                </div>

                <p className="disclaimer" style={{ marginTop: '16px', fontSize: '0.85rem', opacity: '0.8' }}>
                  <em>⚠️ La pubblicazione della classifica nazionale avverrà dopo qualche giorno</em>
                </p>
              </div>
            </div>
          </div>

          {/* Esercitazione Section */}
          <div className={`accordion-item ${expandedSection === 'esercitazione' ? 'expanded' : ''}`}>
            <div className="accordion-header" onClick={() => toggleSection('esercitazione')}>
              <div className="accordion-icon quiz-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11l3 3L22 4"></path>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                </svg>
              </div>
              <span className="accordion-title">Esercitazione</span>
              <svg className="chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
            <div className="accordion-wrapper">
              <div className="accordion-content">
                <a href="https://gare-oct.run.place/octquiz/" className="cta-link">Vai a OCTQuiz</a>
              </div>
            </div>
          </div>
        </div>

        <div className="caccia-card">
          <div className="caccia-icon-container">
            <div className="caccia-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 11h.01"></path>
                <rect x="2" y="11" width="20" height="10" rx="2"></rect>
                <path d="M2 11c0-2.5 2-5 5-5h10c3 0 5 2.5 5 5"></path>
                <path d="M12 11v4"></path>
              </svg>
            </div>
          </div>
          <h2 className="caccia-title">Sei pronto?</h2>
          <p className="caccia-desc">
            Trova tutti i tesori nascosti nella città di {currentCity.name} e scala la classifica nazionale.
          </p>
          <a href="https://gare-oct.run.place/caccia-al-tesoro" className="caccia-btn">
            Partecipa alla caccia
          </a>
        </div>
      </main>
    </div>
  );
};

export default SemifinaleDettaglio;