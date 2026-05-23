require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static(path.join(__dirname)));

const ANTHROPIC_API = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-6';
const API_KEY = process.env.ANTHROPIC_API_KEY;

if (!API_KEY) {
  console.error('\n❌  ANTHROPIC_API_KEY is not set in your .env file.\n   Create a .env file with: ANTHROPIC_API_KEY=sk-ant-...\n');
  process.exit(1);
}

// Proxy: document analysis
app.post('/api/analyze', async (req, res) => {
  try {
    const { messages, system, max_tokens } = req.body;
    const upstream = await fetch(ANTHROPIC_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({ model: MODEL, system, messages, max_tokens: max_tokens || 4096 })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json(data);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: { message: err.message } });
  }
});

// Proxy: chat
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, system } = req.body;
    const upstream = await fetch(ANTHROPIC_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({ model: MODEL, system, messages, max_tokens: 1024 })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json(data);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: { message: err.message } });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n✅  ClearFin running at http://localhost:${PORT}`);
  console.log(`   API key loaded: ${API_KEY.slice(0, 10)}...${API_KEY.slice(-4)}\n`);
});
