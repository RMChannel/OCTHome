import React, { useState } from 'react';
import './Assistenza.css';

const Assistenza = ({ setPath }) => {
  const [formData, setFormData] = useState({
    Nome: '',
    Cognome: '',
    Email: '',
    Argomento: '',
    Messaggio: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      // Usiamo il percorso relativo affinché il proxy definito in package.json funzioni correttamente
      const response = await fetch('/api/assistenza', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // Gestione errori più robusta per evitare "Unexpected end of JSON input"
      const contentType = response.headers.get("content-type");
      let data = {};
      
      if (contentType && contentType.indexOf("application/json") !== -1) {
        data = await response.json();
      }

      if (response.ok) {
        setShowModal(true);
        setFormData({ Nome: '', Cognome: '', Email: '', Argomento: '', Messaggio: '' });
      } else {
        setStatus({ 
          type: 'error', 
          message: `Errore (${response.status}): ${data.message || 'Rifiutato dal server'}` 
        });
      }
    } catch (error) {
      console.error('Error sending request:', error);
      setStatus({ type: 'error', message: 'Connessione al server fallita.' });
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    window.history.pushState({}, '', '/');
    setPath('/');
  };

  const closeModal = () => {
    setShowModal(false);
    goBack();
  };

  return (
    <div className="assistenza-page">
      <header className="assistenza-header">
        <button className="back-arrow" onClick={goBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h1 className="header-title">Assistenza</h1>
      </header>

      <div className="assistenza-content">
        <div className="form-container">
          <p className="form-description">
            Hai bisogno di aiuto? Compila il modulo sottostante e ti risponderemo al più presto tramite email.
          </p>
          
          <form onSubmit={handleSubmit} className="assistenza-form">
            <div className="form-group">
              <label htmlFor="Nome">Nome</label>
              <input
                type="text"
                id="Nome"
                name="Nome"
                value={formData.Nome}
                onChange={handleChange}
                placeholder="Il tuo nome"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="Cognome">Cognome</label>
              <input
                type="text"
                id="Cognome"
                name="Cognome"
                value={formData.Cognome}
                onChange={handleChange}
                placeholder="Il tuo cognome"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="Email">Email</label>
              <input
                type="email"
                id="Email"
                name="Email"
                value={formData.Email}
                onChange={handleChange}
                placeholder="la-tua@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="Argomento">Argomento</label>
              <select
                id="Argomento"
                name="Argomento"
                value={formData.Argomento}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Seleziona un argomento</option>
                <option value="Informazioni Gare">Informazioni Gare</option>
                <option value="Segnalazione Bug">Segnalazione Bug</option>
                <option value="Caccia al Tesoro">Caccia al Tesoro</option>
                <option value="Votazione Fotografica">Votazione Fotografica</option>
                <option value="Altro">Altro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="Messaggio">Messaggio</label>
              <textarea
                id="Messaggio"
                name="Messaggio"
                value={formData.Messaggio}
                onChange={handleChange}
                placeholder="Descrivi la tua richiesta..."
                rows="5"
                required
              ></textarea>
            </div>

            {status.message && (
              <div className={`status-message ${status.type}`}>
                {status.message}
              </div>
            )}

            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Invio in corso...' : 'Invia Richiesta'}
            </button>
          </form>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2>Richiesta Inviata!</h2>
            <p>Grazie per averci contattato. Il team di assistenza riceverà il tuo messaggio a breve.</p>
            <button className="close-modal-button" onClick={closeModal}>
              Torna alla Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assistenza;
