import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { configureCatalogSocket } from './socket/catalogSocket.js';

const PORT = process.env.PORT || 3000;
const configuredOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

function allowOrigin(origin, callback) {
  if (!origin) return callback(null, true);
  const isConfigured = configuredOrigins.includes(origin);
  const isLocalNetwork = /^http:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+):5173$/.test(origin);
  callback(null, isConfigured || isLocalNetwork);
}

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: allowOrigin,
    credentials: true
  },
  connectionStateRecovery: {}
});

app.set('io', io);
configureCatalogSocket(io);

server.listen(PORT, () => {
  console.log(`Service Catalog API running on http://localhost:${PORT}`);
});
