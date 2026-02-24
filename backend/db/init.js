const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./support.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS conversations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sessionId TEXT,
      role TEXT,
      message TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS documents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content TEXT
    )
  `);

  // 👇 AUTO SEED DOCUMENTS IF EMPTY
  db.get("SELECT COUNT(*) as count FROM documents", (err, row) => {
    if (row.count === 0) {
      console.log("Seeding initial documents...");

      db.run(`
        INSERT INTO documents (content)
        VALUES ("You can reset your password from Settings > Security.")
      `);

      db.run(`
        INSERT INTO documents (content)
        VALUES ("Refunds are processed within 5-7 business days.")
      `);

      db.run(`
        INSERT INTO documents (content)
        VALUES ("You can contact support at support@company.com.")
      `);
    }
  });
});

module.exports = db;