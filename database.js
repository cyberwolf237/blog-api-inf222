const Database = require('better-sqlite3');
const db = new Database('blog.db');

// Création de la table articles si elle n'existe pas
db.exec(`
  CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titre TEXT NOT NULL,
    contenu TEXT NOT NULL,
    auteur TEXT NOT NULL,
    date TEXT NOT NULL,
    categorie TEXT NOT NULL,
    tags TEXT NOT NULL
  )
`);

module.exports = db;