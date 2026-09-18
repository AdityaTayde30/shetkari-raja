import express from 'express';
import cors from 'cors';
import http from 'http';
import path from 'path';
import { WebSocketServer } from 'ws';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

import { initDB } from './db.js';
import { router as apiRouter, setWebSocketBroadcast } from './routes/api.js';
import { setWebSocketServer } from './services/sms.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// Connect WebSocket instances to routers & services
setWebSocketServer(wss);
setWebSocketBroadcast(wss);

app.use(cors());
app.use(express.json());

// Initialize SQLite DB
initDB();

// API Routes
app.use('/api', apiRouter);

// WebSocket connection handling
wss.on('connection', (ws) => {
  console.log('[WebSocket] Client connected to live Shetkari Raja feed');

  // Send initial welcome message
  ws.send(JSON.stringify({
    type: 'CONNECTION_ACK',
    data: { message: 'Connected to Shetkari Raja live queue & notifications network', time: new Date().toISOString() }
  }));

  ws.on('message', (message) => {
    try {
      const parsed = JSON.parse(message.toString());
      console.log('[WebSocket Message Received]:', parsed);
    } catch (e) {
      // ignore
    }
  });

  ws.on('close', () => {
    console.log('[WebSocket] Client disconnected');
  });
});

// Serve frontend in production if built
const clientDist = path.join(__dirname, '../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) res.status(200).send('Shetkari Raja API is operational. Run client dev server or build client.');
  });
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`🌾 Shetkari Raja Server running at http://localhost:${PORT}`);
  console.log(`⚡ WebSocket live updates active at ws://localhost:${PORT}`);
});
