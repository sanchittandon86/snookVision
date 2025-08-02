const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../../data/snookvision.db');

// Create database directory if it doesn't exist
const fs = require('fs');
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new sqlite3.Database(dbPath);

// Initialize database tables
const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Users table
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          role TEXT DEFAULT 'user',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Insert default user if not exists
      db.get("SELECT * FROM users WHERE email = 'john@example.com'", (err, row) => {
        if (!row) {
          const bcrypt = require('bcryptjs');
          bcrypt.hash('password', 10).then(hashedPassword => {
            db.run(`
              INSERT INTO users (name, email, password, role) 
              VALUES (?, ?, ?, ?)
            `, ['John Doe', 'john@example.com', hashedPassword, 'user']);
          });
        }
      });

      resolve();
    });
  });
};

module.exports = { db, initDatabase };