const db = require("../db/init");

// Function to clean user query
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/gi, "")   // remove punctuation like ?,.
    .trim();
}

function findRelevantDocs(query) {
  return new Promise((resolve, reject) => {
    const cleanedQuery = `%${normalize(query)}%`;

    db.all(
      `SELECT content FROM documents 
       WHERE LOWER(content) LIKE ?`,
      [cleanedQuery],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows.map(r => r.content));
      }
    );
  });
}

module.exports = { findRelevantDocs };