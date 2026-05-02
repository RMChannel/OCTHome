import React, { useState, useEffect, useRef } from 'react';
import './AttivitaSupplementari.css';
import BottomNavBar from './BottomNavBar';

const attivitaData = [
  {
    day: "Giovedì 23 Aprile",
    date: "2026-04-23",
    events: [
      { time: "17:00", title: "Accoglienza e registrazione obbligatoria delle squadre", location: "Teatro Claudio (Piazza Vecchia)" },
      { time: "17:00", title: "Parata delle squadre e Cerimonia d'apertura", location: "Da Piazza Vecchia al Teatro Claudio" },
      { time: "18:30", title: "Inaugurazione 'Area Docenti' con aperitivo", location: "Spazio esterno del Teatro Claudio" },
    ]
  },
  {
    day: "Venerdì 24 Aprile",
    date: "2026-04-24",
    events: [
      { time: "15:00", title: "Caccia al Tesoro", location: "Vie di Tolfa" },
      { time: "15:00", endTime: "18:00", title: "Volleympiadi (Pallavolo/Basket all'aperto)", location: "Piazza Vittorio Veneto" },
      { time: "15:00", endTime: "18:00", title: "Scacchi e Giochi da Tavolo", location: "Polo Culturale" },
      { time: "16:30", title: "Jam Session e Balli di Gruppo", location: "Palco esterno del Teatro Claudio" },
      { time: "17:00", title: "Tour guidato della città di Tolfa", location: "Centro Storico" },
    ]
  },
  {
    day: "Sabato 25 Aprile",
    date: "2026-04-25",
    events: [
      { time: "10:00", endTime: "13:00", title: "Volleympiadi", location: "Piazza Vittorio Veneto" },
      { time: "15:00", endTime: "18:00", title: "Volleympiadi", location: "Piazza Vittorio Veneto" },
      { 
        time: "15:00", 
        title: "OSPITE VALERIO LOCATELLI (Campione cubo di Rubik)", 
        location: "Polo Culturale",
        isSpecial: true,
        description: "Valerio Locatelli, pluricampione italiano di cubo di Rubik, sarà protagonista il 25 aprile con un doppio appuntamento imperdibile. L'atleta della mente condividerà la sua esperienza in una sessione di Q&A e terrà un workshop sulla gestione delle emozioni nelle competizioni, svelando i segreti per mantenere la calma e la massima concentrazione sotto pressione.",
        image: "/foto/valerio.png"
      },
      { time: "16:30", endTime: "18:00", title: "Scacchi e Giochi da Tavolo", location: "Polo Culturale" },
      { time: "16:30", endTime: "19:00", title: "Jam Session e Balli di Gruppo", location: "Palco esterno del Teatro Claudio" },
      { time: "17:00", title: "Tour guidato della città di Tolfa", location: "Centro Storico" },
    ]
  },
  {
    day: "Domenica 26 Aprile",
    date: "2026-04-26",
    events: [
      { time: "14:30", endTime: "16:00", title: "Volleympiadi", location: "Piazza Vittorio Veneto" },
      { time: "14:30", endTime: "16:00", title: "Scacchi e Giochi da Tavolo", location: "Polo Culturale" },
      { time: "16:30", endTime: "20:30", title: "Cerimonia conclusiva, Finali Battle e Premiazioni", location: "Teatro Claudio" },
    ]
  }
];

const AttivitaSupplementari = ({ setPath }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const activeEventRef = useRef(null);
  const hasScrolled = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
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
      }, 500);
    }
  }, [currentTime]);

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
      end = new Date(start.getTime() + 60 * 60 * 1000);
    }

    if (now >= start && now < end) return 'current';
    if (now < start) return 'upcoming';
    return 'past';
  };

  const isToday = (dateString) => {
    const today = currentTime.toISOString().split('T')[0];
    return dateString === today;
  };

  let nextEventFound = false;

  return (
    <div className="attivita-page">
      <header className="attivita-header">
        <button className="back-arrow" onClick={() => setPath('/')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h1 className="header-title">Attività Extra</h1>
      </header>

      <div className="attivita-content">
        {attivitaData.map((dayData, dayIndex) => {
          const today = isToday(dayData.date);
          return (
            <div key={dayIndex} className={`day-section ${today ? 'today-highlight' : ''}`}>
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

                  const isTarget = status === 'current' || isNext;

                  return (
                    <div 
                      key={eventIndex} 
                      className={`event-card ${status} ${event.isSpecial ? 'special' : ''}`}
                      ref={isTarget ? activeEventRef : null}
                      onClick={() => event.isSpecial && setSelectedEvent(event)}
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
                      {event.isSpecial && <div className="special-badge">OSPITE</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {selectedEvent && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedEvent(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <div className="modal-image-container">
              <img src={selectedEvent.image} alt={selectedEvent.title} className="modal-image" />
            </div>
            <div className="modal-body">
              <div className="modal-badge">Ospite Speciale</div>
              <h2 className="modal-title">{selectedEvent.title}</h2>
              <p className="modal-description">{selectedEvent.description}</p>
            </div>
          </div>
        </div>
      )}

      <BottomNavBar setPath={setPath} activeTab="programma" />
    </div>
  );
};

export default AttivitaSupplementari;
