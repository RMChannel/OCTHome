import React, { useState, useEffect } from 'react';
import './Info.css'; // Riutilizziamo un po' di stile

const Stats = ({ setPath }) => {
  const [password, setPassword] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/stats?password=${password}`);
      if (res.ok) {
        const data = await res.json();
        setStats(data);
        setIsAuthorized(true);
        setError('');
      } else {
        setError('Password errata');
      }
    } catch (err) {
      setError('Errore nel caricamento');
    }
  };

  if (!isAuthorized) {
    return (
      <div className="info-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <form onSubmit={handleLogin} style={{ background: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginBottom: '1rem', color: '#333' }}>Accesso Statistiche</h2>
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button type="submit" className="selection-button" style={{ width: '100%' }}>Accedi</button>
          {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
        </form>
      </div>
    );
  }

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
        <h1 className="header-title">Statistiche Visite</h1>
      </header>
      <main className="info-content" style={{ padding: '1rem' }}>
        <div className="phase-card active" style={{ padding: '1rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #eee' }}>
                <th style={{ textAlign: 'left', padding: '0.5rem' }}>Giorno</th>
                <th style={{ textAlign: 'right', padding: '0.5rem' }}>Visite</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(stats).sort((a, b) => b[0].localeCompare(a[0])).map(([date, count]) => (
                <tr key={date} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '0.5rem' }}>{date}</td>
                  <td style={{ padding: '0.5rem', textAlign: 'right' }}>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Stats;
