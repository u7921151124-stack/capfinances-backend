import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialiseer de database
const db = new Database(join(__dirname, 'capfinances.db'));

// Maak tabellen aan
function initDatabase() {
  // Afspraken tabel
  db.exec(`
    CREATE TABLE IF NOT EXISTS afspraken (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      naam TEXT NOT NULL,
      voornaam TEXT NOT NULL,
      telefoon TEXT NOT NULL,
      email TEXT NOT NULL,
      postcode TEXT NOT NULL,
      datum TEXT NOT NULL,
      type TEXT NOT NULL,
      bericht TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Berichten tabel
  db.exec(`
    CREATE TABLE IF NOT EXISTS berichten (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      aanhef TEXT NOT NULL,
      voornaam TEXT NOT NULL,
      naam TEXT NOT NULL,
      postcode TEXT NOT NULL,
      email TEXT NOT NULL,
      telefoon TEXT NOT NULL,
      type TEXT NOT NULL,
      bericht TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Getuigenissen tabel
  db.exec(`
    CREATE TABLE IF NOT EXISTS getuigenissen (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      naam TEXT NOT NULL,
      rating INTEGER NOT NULL,
      review TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Kantoren tabel
  db.exec(`
    CREATE TABLE IF NOT EXISTS kantoren (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      stad TEXT NOT NULL,
      adres TEXT NOT NULL,
      telefoon TEXT,
      email TEXT
    )
  `);

  // Nieuwsartikelen tabel
  db.exec(`
    CREATE TABLE IF NOT EXISTS nieuws (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titel TEXT NOT NULL,
      inhoud TEXT NOT NULL,
      categorie TEXT,
      publicatieDatum DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Voeg voorbeelddata toe voor getuigenissen
  const checkTestimonials = db.prepare('SELECT COUNT(*) as count FROM getuigenissen').get();
  if (checkTestimonials.count === 0) {
    const insertTestimonial = db.prepare(`
      INSERT INTO getuigenissen (naam, rating, review) VALUES (?, ?, ?)
    `);

    insertTestimonial.run('Pauline L.', 5, 'Uitstekend contact met onze adviseur. Zijn vermogensbenadering is professioneel en stelt ons in staat om onze problemen van gisteren op te lossen. De uitleg was nauwkeurig en de keuzes voor onze toekomst zeer interessant. Wij bevelen hem aan.');
    insertTestimonial.run('Sébastien P.', 5, 'Ik leerde CapFinances kennen via een relatie. Mijn adviseur begeleidt mij al enkele maanden bij mijn projecten. Ik waardeer zijn luisterend oor en de gepersonaliseerde analyse die hij heeft gemaakt om de relevante producten te vinden die aan mijn verwachtingen voldoen. Zijn uitleg is duidelijk en hij is beschikbaar. Ik beveel hem aan.');
    insertTestimonial.run('Marie Noelle M.', 5, 'Wij zijn volledig tevreden met het relevante advies van onze adviseur gedurende 10 jaar. Wij hebben hem aanbevolen aan onze ouders en vrienden die ook zeer tevreden zijn met zijn diensten en advies. We hebben regelmatig contact in het kader van de follow-up van onze dossiers, een vertrouwensrelatie die zich jaar na jaar bevestigt.');
    insertTestimonial.run('Julien D.', 5, 'Een serieus bedrijf bestaande uit professionals, zowel op het gebied van onroerend goed als financiering. Een toegewijd team dat naar de klant luistert en een serieuze follow-up verzekert. Ik beveel 100% aan.');
    insertTestimonial.run('Gwenaelle C.', 5, 'Wij hebben met CapFinances Credit gewerkt voor een courtage dienst voor de financiering van ons project. Uitstekend contact, kwaliteitswerk, serieuze en regelmatige follow-up. Goede luisterbereidheid, beantwoordt aan onze verwachtingen en altijd vriendelijk. Wij bevelen u zonder aarzeling aan.');
    insertTestimonial.run('Alexia L.', 5, 'Begeleid voor de aankoop van een eerste onroerend goed. Uitstekende begeleiding, adviseur beschikbaar en luisterend om mijn vele vragen te beantwoorden. Zeer goed contact, ik beveel +++ aan. Bedankt voor deze zeer goede opvolging!');
  }

  // Voeg voorbeelddata toe voor kantoren
  const checkOffices = db.prepare('SELECT COUNT(*) as count FROM kantoren').get();
  if (checkOffices.count === 0) {
    const insertOffice = db.prepare(`
      INSERT INTO kantoren (stad, adres, telefoon, email) VALUES (?, ?, ?, ?)
    `);

    insertOffice.run('Amiens', 'Rue de la République 15, 80000 Amiens', '+33 3 22 45 67 89', 'amiens@capfinances.nl');
    insertOffice.run('Besançon', 'Avenue Carnot 28, 25000 Besançon', '+33 3 81 23 45 67', 'besancon@capfinances.nl');
    insertOffice.run('Bordeaux', 'Cours de l\'Intendance 45, 33000 Bordeaux', '+33 5 56 78 90 12', 'bordeaux@capfinances.nl');
    insertOffice.run('Caen', 'Rue Saint-Pierre 32, 14000 Caen', '+33 2 31 45 67 89', 'caen@capfinances.nl');
    insertOffice.run('La Rochelle', 'Rue du Palais 18, 17000 La Rochelle', '+33 5 46 34 56 78', 'larochelle@capfinances.nl');
    insertOffice.run('Lorient', 'Cours de Chazelles 25, 56100 Lorient', '+33 2 97 12 34 56', 'lorient@capfinances.nl');
    insertOffice.run('Nantes', 'Rue Crébillon 42, 44000 Nantes', '+33 2 40 23 45 67', 'nantes@capfinances.nl');
    insertOffice.run('Niort', 'Rue Victor Hugo 15, 79000 Niort', '+33 5 49 12 34 56', 'niort@capfinances.nl');
    insertOffice.run('Rouen', 'Rue du Gros-Horloge 38, 76000 Rouen', '+33 2 35 88 87 11', 'rouen@capfinances.nl');
    insertOffice.run('Tours', 'Rue Nationale 52, 37000 Tours', '+33 2 47 23 45 67', 'tours@capfinances.nl');
    insertOffice.run('Angers', 'Rue Lenepveu 28, 49100 Angers', '+33 2 41 12 34 56', 'angers@capfinances.nl');
    insertOffice.run('Biarritz', 'Avenue Édouard VII 12, 64200 Biarritz', '+33 5 59 23 45 67', 'biarritz@capfinances.nl');
    insertOffice.run('Brest', 'Rue de Siam 45, 29200 Brest', '+33 2 98 34 56 78', 'brest@capfinances.nl');
    insertOffice.run('Dijon', 'Rue de la Liberté 35, 21000 Dijon', '+33 3 80 45 67 89', 'dijon@capfinances.nl');
  }

  console.log('✅ Database geïnitialiseerd met voorbeelddata');
}

// Database functies
export const dbFunctions = {
  // Afspraken
  createAfspraak: (data) => {
    const stmt = db.prepare(`
      INSERT INTO afspraken (naam, voornaam, telefoon, email, postcode, datum, type, bericht)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(data.naam, data.voornaam, data.telefoon, data.email, data.postcode, data.datum, data.type, data.bericht);
  },
  
  getAllAfspraken: () => {
    return db.prepare('SELECT * FROM afspraken ORDER BY createdAt DESC').all();
  },

  // Berichten
  createBericht: (data) => {
    const stmt = db.prepare(`
      INSERT INTO berichten (aanhef, voornaam, naam, postcode, email, telefoon, type, bericht)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    return stmt.run(data.aanhef, data.voornaam, data.naam, data.postcode, data.email, data.telefoon, data.type, data.bericht);
  },
  
  getAllBerichten: () => {
    return db.prepare('SELECT * FROM berichten ORDER BY createdAt DESC').all();
  },

  // Getuigenissen
  getAllGetuigenissen: () => {
    return db.prepare('SELECT * FROM getuigenissen ORDER BY createdAt DESC').all();
  },
  
  createGetuigenis: (data) => {
    const stmt = db.prepare(`
      INSERT INTO getuigenissen (naam, rating, review)
      VALUES (?, ?, ?)
    `);
    return stmt.run(data.naam, data.rating, data.review);
  },

  // Kantoren
  getAllKantoren: () => {
    return db.prepare('SELECT * FROM kantoren ORDER BY stad').all();
  },

  // Nieuws
  getAllNieuws: () => {
    return db.prepare('SELECT * FROM nieuws ORDER BY publicatieDatum DESC').all();
  },
  
  createNieuws: (data) => {
    const stmt = db.prepare(`
      INSERT INTO nieuws (titel, inhoud, categorie)
      VALUES (?, ?, ?)
    `);
    return stmt.run(data.titel, data.inhoud, data.categorie);
  }
};

// Initialiseer de database
initDatabase();

export default db;
