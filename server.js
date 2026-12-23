// server.js - Express app: serves public/ and streams agent steps as NDJSON.
require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const { runAgent } = require('./agent');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Tool list for the UI sidebar
app.get('/api/tools', (req, res) => {
  const { declarations } = require('./tools');
  res.json(declarations);
});

app.post('/api/ask', async (req, res) => {
  const question = String(req.body?.question || '').trim();
  if (!question) return res.status(400).json({ error: 'Question is empty.' });

  res.setHeader('Content-Type', 'application/x-ndjson');
  res.setHeader('Cache-Control', 'no-cache');
  const events = [];
  const log = [];
  const emit = (e) => { events.push(e); res.write(JSON.stringify(e) + '\n'); };

  try { await runAgent(question, emit, log); }
  catch (e) { emit({ type: 'error', text: `Unexpected error: ${e.message}` }); }

  // Save full run log (API key is never part of request bodies)
  const file = path.join(__dirname, 'logs', `run-${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
  fs.mkdirSync(path.dirname(file), { recursive: true }); // logs/ is missing on a fresh clone
  fs.writeFileSync(file,JSON.stringify({ question, events, llm_calls: log }, null, 2));
  res.end();
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Engine Risk Agent on http://localhost:${port}`));
