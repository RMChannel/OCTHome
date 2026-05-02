const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
const http = require('http');

const app = express();
const PORT = process.env.PORT || 5001;
const DB_PATH = path.join(__dirname, 'visits.json');
const PASSWORD = process.env.PASSWORD || 'OCTRocks2026@';

app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json());

const initDb = async () => {
  if (!(await fs.pathExists(DB_PATH))) {
    await fs.writeJson(DB_PATH, {});
  }
};
initDb();

app.post('/api/visit', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const db = await fs.readJson(DB_PATH);
    db[today] = (db[today] || 0) + 1;
    await fs.writeJson(DB_PATH, db, { spaces: 2 });
    res.status(200).json({ success: true, today, count: db[today] });
  } catch (err) {
    console.error('Error updating visits:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/stats', async (req, res) => {
  const { password } = req.query;
  if (password !== PASSWORD) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const db = await fs.readJson(DB_PATH);
    res.status(200).json(db);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/assistenza', (req, res) => {
  console.log('--- Ricevuta richiesta Assistenza ---');
  const postData = JSON.stringify(req.body);
  
  // URL del bot preso da variabile d'ambiente o fallback locale
  const botUrl = process.env.BOT_URL || 'http://127.0.0.1:8245/request';
  const url = new URL(botUrl);

  const options = {
    hostname: url.hostname,
    port: url.port || (url.protocol === 'https:' ? 443 : 80),
    path: url.pathname,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const botReq = http.request(options, (botRes) => {
    let responseBody = '';
    botRes.on('data', (chunk) => { responseBody += chunk; });
    botRes.on('end', () => {
      console.log('Risposta dal Bot:', botRes.statusCode, responseBody);
      res.status(botRes.statusCode).send(responseBody);
    });
  });

  botReq.on('error', (err) => {
    console.error('Errore connessione al Bot:', err.message);
    res.status(502).json({ success: false, message: 'Il Bot Telegram non risponde.' });
  });

  botReq.write(postData);
  botReq.end();
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'build')));
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'build', 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 BACKEND ATTIVO su porta ${PORT}`);
  console.log(`🤖 ATTENDO BOT su ${process.env.BOT_URL || 'http://127.0.0.1:8245/request'}\n`);
});
