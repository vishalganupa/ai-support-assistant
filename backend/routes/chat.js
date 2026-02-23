const express = require("express");
const router = express.Router();
const db = require("../db/init");
const { findRelevantDocs } = require("../services/retrieveDocs");
const { askLLM } = require("../services/llm");

router.post("/", async (req, res) => {
  const { message, sessionId } = req.body;

  const docs = await findRelevantDocs(message);

  if (docs.length === 0) {
    return res.json({
      role: "assistant",
      content: "Sorry, I don’t have information about that."
    });
  }

  const answer = await askLLM(message, docs.join("\n"));

  db.run(
    `INSERT INTO conversations (sessionId, role, message) VALUES (?, ?, ?)`,
    [sessionId, "user", message]
  );

  db.run(
    `INSERT INTO conversations (sessionId, role, message) VALUES (?, ?, ?)`,
    [sessionId, "assistant", answer]
  );

  res.json({ role: "assistant", content: answer });
});

module.exports = router;