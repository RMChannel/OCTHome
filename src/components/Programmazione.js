import React, { useState, useEffect, useRef } from 'react';
import './Programmazione.css';
import BottomNavBar from './BottomNavBar';

const programData = [
  {
    day: "Giovedì 23 Aprile",
    date: "2026-04-23",
    events: [
      { time: "16:00", endTime: "17:00", title: "Accoglienza e Sorteggio turni: Prova 'Parlateci di...', Prova Talento e Staffetta della Cultura", location: "Giardino della Villa Comunale" },
      { time: "17:00", title: "Parata delle squadre accompagnata dalla Banda Comunale", location: "Da Piazza Vecchia al Teatro Claudio" },
      { time: "17:30", title: "Cerimonia d'apertura: Saluto autorità e organizzatori", location: "Teatro Claudio" },
      { time: "18:00", endTime: "20:15", title: "Battle 'Miglior Talento': Audizioni (Categoria Musica)", location: "Teatro Claudio" },
      { time: "18:30", title: "Inaugurazione 'Area Docenti' con aperitivo", location: "Spazio esterno del Teatro Claudio" },
      { time: "20:45", endTime: "22:00", title: "CortOlimpiadi: Proiezione dei primi 8 cortometraggi", location: "Teatro Claudio" },
    ]
  },
  {
    day: "Venerdì 24 Aprile",
    date: "2026-04-24",
    events: [
      { time: "08:30", title: "Riscaldamento muscolare: Preparazione fisica", location: "Piazza Vittorio Veneto" },
      { time: "09:00", endTime: "13:30", title: "Staffetta della Cultura: Svolgimento Ufficiale (Soggetta a condizioni meteo)", location: "Piazza Vittorio Veneto" },
      { time: "14:15", endTime: "17:45", title: "Prova Talento: Briefing tecnico (Turno A)", location: "Teatro Claudio" },
      { time: "15:00", title: "Caccia al Tesoro: Inizio svolgimento nelle vie di Tolfa", location: "Vie di Tolfa" },
      { time: "15:00", endTime: "18:00", title: "Volleympiadi: Pallavolo e Basket all'aperto", location: "Piazza Vittorio Veneto" },
      { time: "15:00", endTime: "18:00", title: "Scacchi e Giochi da Tavolo: Attività ricreative", location: "Polo Culturale" },
      { time: "16:30", title: "Jam Session e Balli di Gruppo: Musica e ballo", location: "Palco esterno del Teatro Claudio" },
      { time: "17:00", title: "Tour guidato della città (Richiesta registrazione il 23 Aprile)", location: "Centro Storico" },
      { time: "17:45", endTime: "20:00", title: "Battle 'Miglior Talento': Audizioni (Categoria Recitazione)", location: "Teatro Claudio" },
      { time: "20:30", endTime: "23:00", title: "CortOlimpiadi: Proiezione di 14 cortometraggi", location: "Teatro Claudio" },
    ]
  },
  {
    day: "Sabato 25 Aprile",
    date: "2026-04-25",
    events: [
      { time: "09:00", endTime: "13:30", title: "Prova 'Parlateci di...': Svolgimento Ufficiale (Turno A)", location: "Polo Culturale" },
      { time: "09:00", endTime: "13:30", title: "Prova Talento: Svolgimento Ufficiale (Turno A)", location: "Teatro Claudio" },
      { time: "14:15", endTime: "17:45", title: "Prova Talento: Briefing tecnico (Turno B)", location: "Teatro Claudio" },
      { time: "15:00", endTime: "18:00", title: "Volleympiadi: Attività pomeridiana", location: "Piazza Vittorio Veneto" },
      { time: "15:00", title: "Ospite: Valerio Locatelli (Campione cubo di Rubik)", location: "Polo Culturale" },
      { time: "16:30", endTime: "18:00", title: "Scacchi e Giochi da Tavolo: Attività ricreative", location: "Polo Culturale" },
      { time: "16:30", endTime: "19:00", title: "Jam Session e Balli di Gruppo: Musica e ballo", location: "Palco esterno del Teatro Claudio" },
      { time: "17:00", title: "Tour guidato della città di Tolfa", location: "Centro Storico" },
      { time: "17:45", endTime: "20:00", title: "Battle 'Miglior Talento': Audizioni (Canto, Danza)", location: "Teatro Claudio" },
      { time: "20:30", endTime: "23:00", title: "CortOlimpiadi: Proiezione degli ultimi 11 cortometraggi", location: "Teatro Claudio" },
    ]
  },
  {
    day: "Domenica 26 Aprile",
    date: "2026-04-26",
    events: [
      { time: "09:00", endTime: "13:30", title: "Prova 'Parlateci di...': Svolgimento Ufficiale (Turno B)", location: "Polo Culturale" },
      { time: "09:00", endTime: "13:30", title: "Prova Talento: Svolgimento Ufficiale (Turno B)", location: "Teatro Claudio" },
      { time: "14:30", endTime: "16:00", title: "Volleympiadi: Attività pomeridiana", location: "Piazza Vittorio Veneto" },
      { time: "14:30", endTime: "16:00", title: "Scacchi e Giochi da Tavolo: Attività ricreative", location: "Polo Culturale" },
      { time: "16:30", endTime: "20:30", title: "Cerimonia conclusiva: Finali Battle e Premiazioni", location: "Teatro Claudio" },
    ]
  }
];

const Programmazione = ({ setPath }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const activeEventRef = useRef(null);
  const hasScrolled = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Aggiorna ogni minuto
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activeEventRef.current && !hasScrolled.current) {
      setTimeout(() => {
        activeEventRef.current.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
        hasScrolled.current = true;
      }, 500); // Piccolo delay per assicurarsi che il layout sia pronto
    }
  }, [currentTime]); // Si attiva al primo calcolo degli stati

  const getStatus = (eventDate, eventTime, eventEndTime) => {
    const now = currentTime;
    const [hours, minutes] = eventTime.split(':').map(Number);
    const start = new Date(eventDate);
    start.setHours(hours, minutes, 0, 0);

    let end;
    if (eventEndTime) {
      const [endHours, endMinutes] = eventEndTime.split(':').map(Number);
      end = new Date(eventDate);
      end.setHours(endHours, endMinutes, 0, 0);
    } else {
      end = new Date(start.getTime() + 60 * 60 * 1000); // Default 1 ora se non specificato
    }

    if (now >= start && now < end) return 'current';
    if (now < start) return 'upcoming';
    return 'past';
  };

  const isToday = (dateString) => {
    const today = currentTime.toISOString().split('T')[0];
    return dateString === today;
  };

  // Trova il prossimo evento assoluto
  let nextEventFound = false;

  return (
    <div className="programmazione-page">
      <header className="programmazione-header">
        <button className="back-arrow" onClick={() => setPath('/')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h1 className="header-title">Programma Finali</h1>
        <button className="extra-link-btn" onClick={() => {
          window.history.pushState({}, '', '/attivita-supplementari');
          setPath('/attivita-supplementari');
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          <span>Extra</span>
        </button>
      </header>

      <div className="programmazione-content">
        {programData.map((dayData, dayIndex) => {
          const today = isToday(dayData.date);
          return (
            <div 
              key={dayIndex} 
              className={`day-section ${today ? 'today-highlight' : ''}`}
            >
              <h2 className="day-title">
                {dayData.day}
                {today && <span className="today-badge">OGGI</span>}
              </h2>
              
              <div className="events-list">
                {dayData.events.map((event, eventIndex) => {
                  const status = getStatus(dayData.date, event.time, event.endTime);
                  let isNext = false;
                  
                  if (!nextEventFound && status === 'upcoming') {
                    isNext = true;
                    nextEventFound = true;
                  }

                  // Se l'evento è in corso o è il prossimo, assegna il ref per lo scroll
                  const isTarget = status === 'current' || isNext;

                  return (
                    <div 
                      key={eventIndex} 
                      className={`event-card ${status} ${isNext ? 'next-highlight' : ''}`}
                      ref={isTarget ? activeEventRef : null}
                    >
                      <div className="event-time">
                        <span className="start-time">{event.time}</span>
                        {event.endTime && <span className="end-time"> - {event.endTime}</span>}
                      </div>
                      <div className="event-info">
                        <h3 className="event-title">{event.title}</h3>
                        <div className="event-location">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                          </svg>
                          {event.location}
                        </div>
                      </div>
                      {status === 'current' && <div className="live-badge">IN CORSO</div>}
                      {isNext && <div className="next-badge">PROSSIMO</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <BottomNavBar setPath={setPath} activeTab="programma" />
    </div>
  );
};

export default Programmazione;
