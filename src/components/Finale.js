import React, { useEffect, useState } from 'react';
import BottomNavBar from './BottomNavBar';
import UsefulLinks from './UsefulLinks';
import Sponsors from './Sponsors';

const Finale = ({ setPath }) => {
  const [weather, setWeather] = useState(null);
  const [showForecast, setShowForecast] = useState(false);
  const [forecastData, setForecastData] = useState([]);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    fetchWeather();

    // Gestione scroll se presente hash #prove
    const checkHash = () => {
      if (window.location.hash === '#prove') {
        setTimeout(() => {
          const element = document.getElementById('prove');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    };

    checkHash();
    window.addEventListener('popstate', checkHash);
    
    return () => {
      document.documentElement.classList.remove('dark');
      window.removeEventListener('popstate', checkHash);
    };
  }, []);

  const fetchWeather = async () => {
    try {
      // Coordinate di Tolfa: 42.15, 11.93
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=42.15&longitude=11.93&hourly=temperature_2m,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=Europe%2FRome&start_date=2026-04-14&end_date=2026-04-26`);
      const data = await res.json();

      // Dati di oggi (14 Aprile 2026 come da contesto sessione)
      // Estraggo ore indicative: 9:00, 12:00, 16:00, 21:00
      const hours = [9, 12, 16, 21];
      const todayWeather = hours.map(h => ({
        temp: Math.round(data.hourly.temperature_2m[h]),
        code: data.hourly.weathercode[h]
      }));

      setWeather(todayWeather);

      // Dati previsioni 23-26 Aprile
      // L'indice nell'array daily per il 23 Aprile (partendo dal 14) è 9
      const forecast = [];
      for (let i = 9; i <= 12; i++) {
        forecast.push({
          date: data.daily.time[i],
          max: Math.round(data.daily.temperature_2m_max[i]),
          min: Math.round(data.daily.temperature_2m_min[i]),
          code: data.daily.weathercode[i]
        });
      }
      setForecastData(forecast);
    } catch (err) {
      console.error("Errore meteo:", err);
    }
  };

  const getWeatherIcon = (code) => {
    if (code === 0) return { icon: 'light_mode', color: 'text-yellow-400' };
    if (code <= 3) return { icon: 'partly_cloudy_day', color: 'text-blue-300' };
    if (code <= 48) return { icon: 'cloud', color: 'text-slate-400' };
    if (code <= 67) return { icon: 'rainy', color: 'text-blue-500' };
    if (code <= 77) return { icon: 'ac_unit', color: 'text-white' };
    if (code <= 82) return { icon: 'umbrella', color: 'text-indigo-400' };
    return { icon: 'thunderstorm', color: 'text-purple-400' };
  };

  const gridItems = [
    { icon: 'campaign', label: 'Parlateci di', color: 'text-blue-500', bgColor: 'bg-blue-500/10', path: '/parlatecidi' },
    { icon: 'star', label: 'Prova talento', color: 'text-tertiary', bgColor: 'bg-tertiary/10', path: '/prova-talento' },
    { icon: 'movie', label: 'Cortometraggi', color: 'text-primary-fixed-dim', bgColor: 'bg-primary-fixed-dim/10', path: '/cortometraggi' },
    { icon: 'swords', label: 'Battle', color: 'text-error', bgColor: 'bg-error/10', path: '/battle' },
    { icon: 'history_edu', label: 'Staffetta della cultura', color: 'text-tertiary-fixed-dim', bgColor: 'bg-tertiary-fixed-dim/10', path: '/staffetta-cultura' },
    { icon: 'photo_camera', label: 'Prova fotografica', color: 'text-yellow-400', bgColor: 'bg-yellow-400/10', path: '/prova-fotografica' },
  ];

  const labels = ["Mattina", "12:00", "16:00", "Sera"];

  return (
    <div className="bg-background text-on-background min-h-screen pb-24 font-body">
      <main className="pt-8 px-4 max-w-lg mx-auto space-y-6 pb-40">
        {/* Weather Section - Cliccabile */}
        <section 
          className="bg-surface-container rounded-3xl p-4 shadow-lg border border-white/5 cursor-pointer hover:bg-surface-container-high transition-colors active:scale-[0.98]"
          onClick={() => setShowForecast(true)}
        >
          <div className="grid grid-cols-4 divide-x divide-white/10">
            {weather ? weather.map((w, i) => {
              const info = getWeatherIcon(w.code);
              return (
                <div key={i} className="flex flex-col items-center justify-center space-y-1 px-1">
                  <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold truncate w-full text-center">{labels[i]}</span>
                  <span className={`material-symbols-outlined ${info.color}`}>{info.icon}</span>
                  <span className="text-sm font-bold">{w.temp}°C</span>
                </div>
              );
            }) : (
              <div className="col-span-4 py-2 text-center text-xs text-on-surface-variant animate-pulse">Caricamento meteo...</div>
            )}
          </div>
          <div className="mt-2 text-[9px] text-center text-on-surface-variant uppercase font-bold tracking-widest opacity-50">
            Clicca per le previsioni 23-26 Aprile
          </div>
        </section>

        {/* Orari Section */}
        <section>
          <button
            onClick={() => {
              window.history.pushState({}, '', '/programmazione');
              setPath('/programmazione');
            }}
            className="w-full relative overflow-hidden rounded-[1.75rem] border border-blue-300/20 bg-gradient-to-r from-blue-600/30 via-sky-500/20 to-indigo-500/30 p-5 flex items-center justify-between gap-4 shadow-[0_10px_30px_rgba(59,130,246,0.2)] hover:scale-[1.01] transition-transform"
          >
            <div className="absolute -top-10 -right-8 w-28 h-28 rounded-full bg-blue-300/20 blur-2xl" />
            <div className="relative z-10 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-300/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-blue-200 weight-fill">schedule</span>
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.2em] text-blue-200 font-black">Programma</p>
                <p className="text-white text-base font-black tracking-tight">Orari e Attività</p>
              </div>
            </div>
            <span className="relative z-10 material-symbols-outlined text-white/90">arrow_forward</span>
          </button>
        </section>

        {/* Attivita Extra Section */}
        <section>
          <button
            onClick={() => {
              window.history.pushState({}, '', '/attivita-supplementari');
              setPath('/attivita-supplementari');
            }}
            className="w-full relative overflow-hidden rounded-[1.75rem] border border-amber-300/20 bg-gradient-to-r from-amber-600/30 via-orange-500/20 to-yellow-500/30 p-5 flex items-center justify-between gap-4 shadow-[0_10px_30px_rgba(245,158,11,0.2)] hover:scale-[1.01] transition-transform"
          >
            <div className="absolute -top-10 -right-8 w-28 h-28 rounded-full bg-amber-300/20 blur-2xl" />
            <div className="relative z-10 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-300/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-amber-200 weight-fill">star</span>
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.2em] text-amber-200 font-black">Extra</p>
                <p className="text-white text-base font-black tracking-tight">Attività e Ospiti</p>
              </div>
            </div>
            <span className="relative z-10 material-symbols-outlined text-white/90">arrow_forward</span>
          </button>
        </section>

        {/* Map Section */}
        <section className="space-y-4">
          <div className="relative rounded-[2rem] overflow-hidden aspect-video shadow-2xl group">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              alt="Tolfa aerial view" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIPkvWKQ0iNeSCQ1W9J-IVZ2c1Br-kVCVq02-xeNvThUUF6Hh2M0T3KVxwIGPC-GW78mFi_nQA6IxWrfpO_8KIQps2iw6WYimLNXWNcaxS-ozeNdZp3w5t13PrDS4d8JC-slGtczxGHLIxaaUagZoyw3fDGat7DV9FqtHXfW3d4jLW3vI9t2jeySwuFBpu2G5r4Ym5r-iRO0cDx1Slh8kuLoLi_tEey__rO_agNIbZ4mTCINnj2KSkdwBHUIICl9TqRtxqS4g1A6o"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
            <div className="absolute bottom-4 left-6">
              <span className="text-[10px] font-black tracking-[0.2em] text-blue-400 uppercase">Località</span>
              <h2 className="text-2xl font-bold tracking-tight text-white">Tolfa, Italia</h2>
            </div>
          </div>
          <button
            onClick={() => {
              window.history.pushState({}, '', '/mappa');
              setPath('/mappa');
            }}
            className="w-full relative overflow-hidden rounded-[1.75rem] border border-cyan-300/20 bg-gradient-to-r from-blue-600/30 via-cyan-500/20 to-sky-500/30 p-5 flex items-center justify-between gap-4 shadow-[0_10px_30px_rgba(34,211,238,0.2)] hover:scale-[1.01] transition-transform"
          >
            <div className="absolute -top-10 -right-8 w-28 h-28 rounded-full bg-cyan-300/20 blur-2xl" />
            <div className="relative z-10 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-cyan-300/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-cyan-200 weight-fill">map</span>
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-200 font-black">Esplora</p>
                <p className="text-white text-base font-black tracking-tight">Mappa Interattiva</p>
              </div>
            </div>
            <span className="relative z-10 material-symbols-outlined text-white/90">arrow_forward</span>
          </button>
        </section>

        {/* Competition Grid */}
        <section id="prove" className="grid grid-cols-2 gap-4">
          {gridItems.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-surface-container p-6 rounded-[2rem] border border-white/5 flex flex-col items-center justify-center space-y-3 hover:bg-primary-container group transition-all cursor-pointer"
              onClick={() => {
                if (item.path) {
                  window.history.pushState({}, '', item.path);
                  setPath(item.path);
                }
              }}
            >
              <div className={`w-12 h-12 rounded-2xl ${item.bgColor} flex items-center justify-center group-hover:bg-white/20`}>
                <span className={`material-symbols-outlined ${item.color} group-hover:text-white`}>{item.icon}</span>
              </div>
              <span className="text-xs font-bold text-center tracking-tight group-hover:text-white uppercase">{item.label}</span>
            </div>
          ))}
        </section>

        <section>
          <button
            onClick={() => {
              window.history.pushState({}, '', '/mappa-luoghi');
              setPath('/mappa-luoghi');
            }}
            className="w-full relative overflow-hidden rounded-[1.75rem] border border-emerald-300/20 bg-gradient-to-r from-emerald-600/30 via-teal-500/20 to-cyan-500/30 p-5 flex items-center justify-between gap-4 shadow-[0_10px_30px_rgba(16,185,129,0.2)] hover:scale-[1.01] transition-transform"
          >
            <div className="absolute -top-10 -right-8 w-28 h-28 rounded-full bg-emerald-300/20 blur-2xl" />
            <div className="relative z-10 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-300/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-emerald-200 weight-fill">place</span>
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-200 font-black">Finali</p>
                <p className="text-white text-base font-black tracking-tight">Luoghi d'interesse</p>
              </div>
            </div>
            <span className="relative z-10 material-symbols-outlined text-white/90">arrow_forward</span>
          </button>
        </section>

        {/* Treasure Hunt Section */}
        <section className="pt-6 pb-8">
          <div className="relative bg-surface-container-high rounded-3xl p-6 overflow-hidden shadow-2xl border border-primary/20">
            {/* Glow Effect */}
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-primary/20 blur-[64px]"></div>
            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-primary text-5xl weight-fill">explore</span>
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight text-white uppercase">Partecipa alla Caccia</h2>
                <p className="text-on-surface-variant text-sm mt-2 leading-relaxed">Esplora Tolfa, risolvi gli enigmi nascosti tra i vicoli storici e trova il forziere finale per vincere premi incredibili.</p>
              </div>
              <button 
                onClick={() => window.open('https://gare-oct.run.place/caccia-al-tesoro-tolfa', '_blank')}
                className="w-full bg-primary hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-[0_0_20px_rgba(25,93,230,0.4)] transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest text-sm decoration-none"
              >
                <span className="material-symbols-outlined weight-fill">inventory_2</span>
                Partecipa alla caccia
              </button>
            </div>
          </div>
        </section>

        {/* Useful Links Section */}
        <UsefulLinks setPath={setPath} />
        <Sponsors />
      </main>
      {/* Forecast Overlay/Widget */}
      {showForecast && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-surface-container w-full max-w-sm rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-primary-container/20">
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-tight">Meteo Finali</h3>
                <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest">Tolfa, 23-26 Aprile</p>
              </div>
              <button 
                onClick={() => setShowForecast(false)}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <span className="material-symbols-outlined text-white">close</span>
              </button>
            </div>
            <div className="p-6 space-y-4">
              {forecastData.map((f, i) => {
                const info = getWeatherIcon(f.code);
                const date = new Date(f.date);
                const dayName = date.toLocaleDateString('it-IT', { weekday: 'short' });
                const dayNum = date.getDate();

                return (
                  <div key={i} className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="flex flex-col">
                      <span className="text-xs font-black uppercase text-blue-400">{dayName}</span>
                      <span className="text-lg font-bold text-white">{dayNum} Apr</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className={`material-symbols-outlined ${info.color} text-3xl`}>{info.icon}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-lg font-bold text-white">{f.max}°</span>
                      <span className="text-xs text-on-surface-variant font-bold">{f.min}°</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="p-6 pt-0 text-center">
              <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed italic">
                * Dati basati sulle previsioni stagionali. Soggetti a variazioni.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* BottomNavBar */}
      <BottomNavBar setPath={setPath} activeTab={window.location.hash === '#prove' ? 'prove' : 'home'} />
    </div>
  );
};

export default Finale;
