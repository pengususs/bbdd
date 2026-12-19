const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || '/').split('?')[0];
  const relPath = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
  const fullPath = path.join(ROOT, relPath);

  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server });
const rooms = new Map(); // code -> { host: ws, guest: ws | null }

function sendJSON(ws, obj) {
  if (ws && ws.readyState === 1) {
    ws.send(JSON.stringify(obj));
  }
}

wss.on('connection', (ws) => {
  ws.roomCode = null;
  ws.role = null;

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch (_) {
      return;
    }

    if (msg.type === 'create') {
      const code = String(msg.room || '').toUpperCase().slice(0, 8);
      if (!code || rooms.has(code)) {
        sendJSON(ws, { type: 'error', message: 'Room code already in use. Try again.' });
        return;
      }
      rooms.set(code, { host: ws, guest: null });
      ws.roomCode = code;
      ws.role = 'host';
      sendJSON(ws, { type: 'created', room: code });
    } else if (msg.type === 'join') {
      const code = String(msg.room || '').toUpperCase().slice(0, 8);
      const room = rooms.get(code);
      if (!room) {
        sendJSON(ws, { type: 'error', message: `Room ${code} not found.` });
        return;
      }
      if (room.guest) {
        sendJSON(ws, { type: 'error', message: `Room ${code} is already full.` });
        return;
      }
      room.guest = ws;
      ws.roomCode = code;
      ws.role = 'guest';
      sendJSON(room.host, { type: 'paired', role: 'host', room: code });
      sendJSON(room.guest, { type: 'paired', role: 'guest', room: code });
    } else if (msg.type === 'relay' && ws.roomCode) {
      const room = rooms.get(ws.roomCode);
      if (!room) return;
      const target = ws.role === 'host' ? room.guest : room.host;
      if (target) sendJSON(target, { type: 'relay', payload: msg.payload });
    }
  });

  ws.on('close', () => {
    if (!ws.roomCode) return;
    const room = rooms.get(ws.roomCode);
    if (!room) return;
    const other = ws.role === 'host' ? room.guest : room.host;
    if (other) sendJSON(other, { type: 'peer_left' });
    rooms.delete(ws.roomCode);
  });
});

server.listen(PORT, () => {
  console.log(`Waddle & Toss server running at http://localhost:${PORT}`);
});
