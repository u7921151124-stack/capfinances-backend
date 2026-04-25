import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { dbFunctions } from './database.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'CapFinances API draait' });
});

// Afspraken endpoints
app.post('/api/appointments', (req, res) => {
  try {
    const result = dbFunctions.createAfspraak(req.body);
    res.status(201).json({ 
      success: true, 
      message: 'Afspraak succesvol aangemaakt',
      id: result.lastInsertRowid 
    });
  } catch (error) {
    console.error('Fout bij aanmaken afspraak:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Fout bij aanmaken afspraak',
      error: error.message 
    });
  }
});

app.get('/api/appointments', (req, res) => {
  try {
    const afspraken = dbFunctions.getAllAfspraken();
    res.json(afspraken);
  } catch (error) {
    console.error('Fout bij ophalen afspraken:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Fout bij ophalen afspraken',
      error: error.message 
    });
  }
});

// Berichten endpoints
app.post('/api/messages', (req, res) => {
  try {
    const result = dbFunctions.createBericht(req.body);
    res.status(201).json({ 
      success: true, 
      message: 'Bericht succesvol verzonden',
      id: result.lastInsertRowid 
    });
  } catch (error) {
    console.error('Fout bij verzenden bericht:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Fout bij verzenden bericht',
      error: error.message 
    });
  }
});

app.get('/api/messages', (req, res) => {
  try {
    const berichten = dbFunctions.getAllBerichten();
    res.json(berichten);
  } catch (error) {
    console.error('Fout bij ophalen berichten:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Fout bij ophalen berichten',
      error: error.message 
    });
  }
});

// Getuigenissen endpoints
app.get('/api/testimonials', (req, res) => {
  try {
    const getuigenissen = dbFunctions.getAllGetuigenissen();
    res.json(getuigenissen);
  } catch (error) {
    console.error('Fout bij ophalen getuigenissen:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Fout bij ophalen getuigenissen',
      error: error.message 
    });
  }
});

app.post('/api/testimonials', (req, res) => {
  try {
    const result = dbFunctions.createGetuigenis(req.body);
    res.status(201).json({ 
      success: true, 
      message: 'Getuigenis succesvol toegevoegd',
      id: result.lastInsertRowid 
    });
  } catch (error) {
    console.error('Fout bij toevoegen getuigenis:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Fout bij toevoegen getuigenis',
      error: error.message 
    });
  }
});

// Kantoren endpoints
app.get('/api/offices', (req, res) => {
  try {
    const kantoren = dbFunctions.getAllKantoren();
    res.json(kantoren);
  } catch (error) {
    console.error('Fout bij ophalen kantoren:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Fout bij ophalen kantoren',
      error: error.message 
    });
  }
});

// Nieuws endpoints
app.get('/api/news', (req, res) => {
  try {
    const nieuws = dbFunctions.getAllNieuws();
    res.json(nieuws);
  } catch (error) {
    console.error('Fout bij ophalen nieuws:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Fout bij ophalen nieuws',
      error: error.message 
    });
  }
});

app.post('/api/news', (req, res) => {
  try {
    const result = dbFunctions.createNieuws(req.body);
    res.status(201).json({ 
      success: true, 
      message: 'Nieuwsartikel succesvol toegevoegd',
      id: result.lastInsertRowid 
    });
  } catch (error) {
    console.error('Fout bij toevoegen nieuws:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Fout bij toevoegen nieuws',
      error: error.message 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 CapFinances API server draait op http://localhost:${PORT}`);
  console.log(`📊 Database initialisatie voltooid`);
  console.log(`\n📍 Beschikbare endpoints:`);
  console.log(`   GET  /api/health`);
  console.log(`   POST /api/appointments`);
  console.log(`   GET  /api/appointments`);
  console.log(`   POST /api/messages`);
  console.log(`   GET  /api/messages`);
  console.log(`   GET  /api/testimonials`);
  console.log(`   POST /api/testimonials`);
  console.log(`   GET  /api/offices`);
  console.log(`   GET  /api/news`);
  console.log(`   POST /api/news`);
});

export default app;
