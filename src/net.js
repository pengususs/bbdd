window.Waddle = window.Waddle || {};

(function (W) {
  const ROOM_PREFIX = 'waddle-toss-room-';

  function generateCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  class NetManager {
    constructor() {
      this.mode = 'local'; // 'local' | 'host' | 'guest'
      this.transport = 'p2p'; // 'p2p' | 'ws'
      this.roomCode = '';
      this.connected = false;
      this.peer = null;
      this.conn = null;
      this.ws = null;
      this.onStatus = null;
      this.onMessage = null;
      this.onConnected = null;
      this.onDisconnected = null;
    }

    setStatus(text, isError = false) {
      if (this.onStatus) this.onStatus(text, isError);
    }

    disconnect() {
      this.connected = false;
      if (this.conn) {
        try { this.conn.close(); } catch (_) {}
        this.conn = null;
      }
      if (this.peer) {
        try { this.peer.destroy(); } catch (_) {}
        this.peer = null;
      }
      if (this.ws) {
        try { this.ws.close(); } catch (_) {}
        this.ws = null;
      }
      this.mode = 'local';
      this.roomCode = '';
    }

    send(msg) {
      if (!this.connected) return;
      if (this.transport === 'p2p' && this.conn && this.conn.open) {
        this.conn.send(msg);
      } else if (this.transport === 'ws' && this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify({ type: 'relay', payload: msg }));
      }
    }

    // --- HOST ---
    hostP2P() {
      this.disconnect();
      if (typeof window.Peer === 'undefined') {
        this.setStatus('PeerJS library not loaded (check internet or use WebSocket mode).', true);
        return;
      }
      this.mode = 'host';
      this.transport = 'p2p';
      this.roomCode = generateCode();
      this.setStatus(`Creating room ${this.roomCode}...`);

      this.peer = new window.Peer(ROOM_PREFIX + this.roomCode);
      this.peer.on('open', () => {
        this.setStatus(`Room ${this.roomCode} ready! Share the code with your partner.`);
      });
      this.peer.on('connection', (conn) => {
        if (this.conn) {
          conn.close();
          return;
        }
        this.conn = conn;
        this.wirePeerConn(conn);
      });
      this.peer.on('error', (err) => {
        this.setStatus(`Connection error: ${err.type || err.message}`, true);
      });
    }

    joinP2P(rawCode) {
      const code = (rawCode || '').trim().toUpperCase();
      if (code.length < 4) {
        this.setStatus('Please enter a 4-character room code.', true);
        return;
      }
      this.disconnect();
      if (typeof window.Peer === 'undefined') {
        this.setStatus('PeerJS library not loaded (check internet or use WebSocket mode).', true);
        return;
      }
      this.mode = 'guest';
      this.transport = 'p2p';
      this.roomCode = code;
      this.setStatus(`Connecting to room ${code}...`);

      this.peer = new window.Peer();
      this.peer.on('open', () => {
        const conn = this.peer.connect(ROOM_PREFIX + code, { reliable: false });
        this.conn = conn;
        this.wirePeerConn(conn);
      });
      this.peer.on('error', (err) => {
        this.setStatus(`Could not join room ${code}: ${err.type || err.message}`, true);
      });
    }

    wirePeerConn(conn) {
      conn.on('open', () => {
        this.connected = true;
        this.setStatus(`Connected to room ${this.roomCode}!`);
        if (this.onConnected) this.onConnected(this.mode, this.roomCode);
      });
      conn.on('data', (data) => {
        if (this.onMessage) this.onMessage(data);
      });
      conn.on('close', () => {
        this.connected = false;
        this.setStatus('Partner disconnected.', true);
        if (this.onDisconnected) this.onDisconnected();
      });
    }

    // --- WEBSOCKET SERVER MODE ---
    hostWS(wsUrl) {
      this.disconnect();
      this.mode = 'host';
      this.transport = 'ws';
      this.roomCode = generateCode();
      this.connectWS(wsUrl, { type: 'create', room: this.roomCode });
    }

    joinWS(wsUrl, rawCode) {
      const code = (rawCode || '').trim().toUpperCase();
      if (code.length < 4) {
        this.setStatus('Please enter a 4-character room code.', true);
        return;
      }
      this.disconnect();
      this.mode = 'guest';
      this.transport = 'ws';
      this.roomCode = code;
      this.connectWS(wsUrl, { type: 'join', room: code });
    }

    connectWS(wsUrl, initMsg) {
      const url = (wsUrl || '').trim() || 'ws://localhost:3000';
      this.setStatus(`Connecting to ${url}...`);
      try {
        this.ws = new WebSocket(url);
      } catch (e) {
        this.setStatus(`Invalid WebSocket URL: ${url}`, true);
        return;
      }

      this.ws.onopen = () => {
        this.ws.send(JSON.stringify(initMsg));
      };
      this.ws.onmessage = (ev) => {
        let msg;
        try {
          msg = JSON.parse(ev.data);
        } catch (_) {
          return;
        }
        if (msg.type === 'created') {
          this.setStatus(`Room ${this.roomCode} ready on server! Share the code.`);
        } else if (msg.type === 'paired') {
          this.connected = true;
          this.setStatus(`Connected to room ${this.roomCode}!`);
          if (this.onConnected) this.onConnected(this.mode, this.roomCode);
        } else if (msg.type === 'relay' && this.onMessage) {
          this.onMessage(msg.payload);
        } else if (msg.type === 'peer_left') {
          this.connected = false;
          this.setStatus('Partner left the room.', true);
          if (this.onDisconnected) this.onDisconnected();
        } else if (msg.type === 'error') {
          this.setStatus(msg.message || 'Server error.', true);
        }
      };
      this.ws.onerror = () => {
        this.setStatus(`Could not connect to WebSocket server at ${url}.`, true);
      };
      this.ws.onclose = () => {
        if (this.connected) {
          this.connected = false;
          this.setStatus('Disconnected from server.', true);
          if (this.onDisconnected) this.onDisconnected();
        }
      };
    }
  }

  W.NetManager = NetManager;
})(window.Waddle);
