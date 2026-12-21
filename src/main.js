window.Waddle = window.Waddle || {};

(function (W) {
  const audio = new W.SoundFX();
  const engine = new W.GameEngine(audio);
  const net = new W.NetManager();

  const canvas = document.getElementById('game-canvas');
  const renderer = new W.GameRenderer(canvas);

  // UI elements
  const menuOverlay = document.getElementById('menu-overlay');
  const onlinePanel = document.getElementById('online-panel');
  const hudBar = document.getElementById('hud-bar');
  const hintBar = document.getElementById('hint-bar');
  const levelTitleEl = document.getElementById('level-title');
  const hintTextEl = document.getElementById('hint-text');
  const levelPillsEl = document.getElementById('level-pills');
  const roomBadgeEl = document.getElementById('room-badge');
  const netStatusEl = document.getElementById('net-status');
  const roomCodeDisplayEl = document.getElementById('room-code-display');
  const joinCodeInput = document.getElementById('join-code-input');
  const wsUrlRow = document.getElementById('ws-url-row');
  const wsUrlInput = document.getElementById('ws-url-input');
  const btnNextLevel = document.getElementById('btn-next-level');
  const btnCheckpoint = document.getElementById('btn-checkpoint');
  const btnDebug = document.getElementById('btn-debug');
  const btnMute = document.getElementById('btn-mute');

  let gameActive = false;
  let keysDown = new Set();
  let remoteGuestInput = engine.emptyInput();
  let lastFrameTime = performance.now();
  let accumulator = 0;
  let tickCount = 0;
  let autoAdvanceDone = false;

  // Initialize Level 1 behind the title menu so the canvas is alive right away
  engine.loadLevel(0);

  function buildLevelPills() {
    levelPillsEl.innerHTML = '';
    W.LEVELS.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      btn.className = 'level-pill' + (idx === engine.levelIndex ? ' active' : '');
      btn.textContent = String(lvl.id);
      btn.title = `Level ${lvl.id}: ${lvl.name}`;
      btn.addEventListener('click', () => requestLoadLevel(idx));
      levelPillsEl.appendChild(btn);
    });
  }

  function updateHUD() {
    const lvl = engine.level;
    if (!lvl) return;
    levelTitleEl.textContent = `Level ${lvl.id}: ${lvl.name}`;
    hintTextEl.textContent = lvl.hint;
    Array.from(levelPillsEl.children).forEach((el, idx) => {
      el.classList.toggle('active', idx === engine.levelIndex);
    });
    btnNextLevel.classList.toggle('hidden', !engine.levelComplete);
    btnCheckpoint.classList.toggle('hidden', engine.activeCheckpoint < 0);
    btnDebug.classList.toggle('hidden', net.mode !== 'local');
    btnDebug.classList.toggle('btn-butter', engine.debugFly);
    btnDebug.textContent = engine.debugFly ? '🛠 Fly: ON (G)' : '🛠 Fly (G)';

    if (net.mode === 'local') {
      roomBadgeEl.classList.add('hidden');
    } else {
      roomBadgeEl.classList.remove('hidden');
      const roleLabel = net.mode === 'host' ? 'Host (Dee)' : 'Guest (Doo)';
      roomBadgeEl.textContent = `Room ${net.roomCode} · ${roleLabel}`;
    }
  }

  function requestLoadLevel(idx) {
    autoAdvanceDone = false;
    if (net.mode === 'guest' && net.connected) {
      net.send({ type: 'cmd', action: 'level', index: idx });
      return;
    }
    engine.loadLevel(idx);
    updateHUD();
    if (net.mode === 'host' && net.connected) {
      net.send({ type: 'state', data: engine.getSnapshot() });
    }
  }

  function requestResetLevel() {
    requestLoadLevel(engine.levelIndex);
  }

  function requestCheckpointRespawn() {
    if (engine.activeCheckpoint < 0) return;
    if (net.mode === 'guest' && net.connected) {
      net.send({ type: 'cmd', action: 'checkpoint' });
      return;
    }
    if (engine.respawnAtCheckpoint()) {
      updateHUD();
      if (net.mode === 'host' && net.connected) {
        net.send({ type: 'state', data: engine.getSnapshot() });
      }
    }
  }

  // --- INPUT READING ---
  function readGamepad(index) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads[index];
    if (!gp) return null;
    const axX = gp.axes[0] || 0;
    const axY = gp.axes[1] || 0;
    return {
      left: axX < -0.35 || !!(gp.buttons[14] && gp.buttons[14].pressed),
      right: axX > 0.35 || !!(gp.buttons[15] && gp.buttons[15].pressed),
      up: axY < -0.45 || !!(gp.buttons[12] && gp.buttons[12].pressed),
      down: axY > 0.45 || !!(gp.buttons[13] && gp.buttons[13].pressed),
      jump: !!(gp.buttons[0] && gp.buttons[0].pressed),
      grab: !!((gp.buttons[2] && gp.buttons[2].pressed) || (gp.buttons[1] && gp.buttons[1].pressed) || (gp.buttons[5] && gp.buttons[5].pressed)),
      emote: !!(gp.buttons[3] && gp.buttons[3].pressed),
    };
  }

  function mergeInput(a, b) {
    if (!b) return a;
    return {
      left: a.left || b.left,
      right: a.right || b.right,
      up: a.up || b.up,
      down: a.down || b.down,
      jump: a.jump || b.jump,
      grab: a.grab || b.grab,
      emote: a.emote || b.emote,
    };
  }

  function getLocalP1Input() {
    const kb = {
      left: keysDown.has('KeyA'),
      right: keysDown.has('KeyD'),
      up: keysDown.has('KeyW'),
      down: keysDown.has('KeyS'),
      jump: keysDown.has('KeyW') || keysDown.has('Space'),
      grab: keysDown.has('KeyE') || keysDown.has('KeyF'),
      emote: keysDown.has('KeyQ'),
    };
    return mergeInput(kb, readGamepad(0));
  }

  function getLocalP2Input() {
    const kb = {
      left: keysDown.has('ArrowLeft'),
      right: keysDown.has('ArrowRight'),
      up: keysDown.has('ArrowUp'),
      down: keysDown.has('ArrowDown'),
      jump: keysDown.has('ArrowUp'),
      grab:
        keysDown.has('ShiftRight') ||
        keysDown.has('Enter') ||
        keysDown.has('Slash') ||
        keysDown.has('KeyK'),
      emote: keysDown.has('KeyM') || keysDown.has('KeyL'),
    };
    return mergeInput(kb, readGamepad(1));
  }

  function getOnlineSinglePlayerInput() {
    // Allow either WASD or Arrow keys when playing online!
    return mergeInput(getLocalP1Input(), getLocalP2Input());
  }

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    keysDown.add(e.code);
    if (gameActive && e.code === 'KeyR' && !e.repeat) {
      requestResetLevel();
    } else if (gameActive && e.code === 'KeyC' && !e.repeat) {
      requestCheckpointRespawn();
    } else if (gameActive && net.mode === 'local' && e.code === 'KeyG' && !e.repeat) {
      toggleDebugFly();
    } else if (gameActive && net.mode === 'local' && e.code === 'KeyT' && !e.repeat) {
      summonPartner();
    }
  });

  window.addEventListener('keyup', (e) => {
    keysDown.delete(e.code);
  });

  window.addEventListener('blur', () => {
    keysDown.clear();
  });

  // --- NETWORKING EVENTS ---
  engine.onEvent = (ev) => {
    if (net.mode === 'host' && net.connected && ev.type === 'sound') {
      net.send({ type: 'sound', name: ev.name });
    }
  };

  net.onStatus = (text, isError) => {
    netStatusEl.textContent = text;
    netStatusEl.classList.toggle('error', !!isError);
    if (net.mode === 'host' && net.roomCode) {
      roomCodeDisplayEl.textContent = net.roomCode;
      roomCodeDisplayEl.classList.remove('hidden');
    } else {
      roomCodeDisplayEl.classList.add('hidden');
    }
  };

  net.onConnected = (mode) => {
    engine.debugFly = false;
    renderer.focusPlayerId = mode === 'host' ? 0 : 1;
    startGame();
    if (mode === 'host') {
      engine.loadLevel(0);
      updateHUD();
      net.send({ type: 'state', data: engine.getSnapshot() });
    }
  };

  net.onDisconnected = () => {
    renderer.focusPlayerId = -1;
    if (gameActive) {
      roomBadgeEl.textContent = 'Partner disconnected (Local fallback)';
    }
  };

  net.onMessage = (msg) => {
    if (!msg || !msg.type) return;
    if (net.mode === 'host') {
      if (msg.type === 'input' && msg.data) {
        remoteGuestInput = msg.data;
      } else if (msg.type === 'cmd') {
        if (msg.action === 'level') requestLoadLevel(msg.index);
        else if (msg.action === 'reset') requestResetLevel();
        else if (msg.action === 'checkpoint') requestCheckpointRespawn();
      }
    } else if (net.mode === 'guest') {
      if (msg.type === 'state' && msg.data) {
        const prevIdx = engine.levelIndex;
        const wasComplete = engine.levelComplete;
        const prevCp = engine.activeCheckpoint;
        engine.applySnapshot(msg.data);
        if (
          prevIdx !== engine.levelIndex ||
          wasComplete !== engine.levelComplete ||
          prevCp !== engine.activeCheckpoint
        ) {
          updateHUD();
        }
      } else if (msg.type === 'sound' && msg.name) {
        audio.play(msg.name);
      }
    }
  };

  // --- UI BUTTON HANDLERS ---
  function startGame() {
    gameActive = true;
    menuOverlay.classList.add('hidden');
    hudBar.classList.remove('hidden');
    hintBar.classList.remove('hidden');
    buildLevelPills();
    updateHUD();
  }

  function showMenu() {
    gameActive = false;
    net.disconnect();
    renderer.focusPlayerId = -1;
    menuOverlay.classList.remove('hidden');
    hudBar.classList.add('hidden');
    hintBar.classList.add('hidden');
    onlinePanel.classList.add('hidden');
    roomCodeDisplayEl.classList.add('hidden');
    netStatusEl.textContent = '';
  }

  document.getElementById('btn-play-local').addEventListener('click', () => {
    net.disconnect();
    renderer.focusPlayerId = -1;
    engine.loadLevel(0);
    startGame();
  });

  document.getElementById('btn-open-online').addEventListener('click', () => {
    onlinePanel.classList.toggle('hidden');
  });

  document.querySelectorAll('input[name="transport"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const isWS = document.querySelector('input[name="transport"]:checked').value === 'ws';
      wsUrlRow.classList.toggle('hidden', !isWS);
    });
  });

  document.getElementById('btn-host-room').addEventListener('click', () => {
    const transport = document.querySelector('input[name="transport"]:checked').value;
    if (transport === 'ws') {
      net.hostWS(wsUrlInput.value);
    } else {
      net.hostP2P();
    }
  });

  document.getElementById('btn-join-room').addEventListener('click', () => {
    const transport = document.querySelector('input[name="transport"]:checked').value;
    const code = joinCodeInput.value;
    if (transport === 'ws') {
      net.joinWS(wsUrlInput.value, code);
    } else {
      net.joinP2P(code);
    }
  });

  function toggleDebugFly() {
    if (net.mode !== 'local') return;
    engine.debugFly = !engine.debugFly;
    updateHUD();
  }

  function summonPartner() {
    if (net.mode !== 'local') return;
    const p0 = engine.players[0];
    const p1 = engine.players[1];
    p1.carrying = null;
    p1.carriedBy = -1;
    p1.standingOnPlayer = -1;
    p1.x = Math.max(0, Math.min(engine.worldW - p1.w, p0.x + p0.facing * 42));
    p1.y = p0.y;
    p1.vx = 0;
    p1.vy = 0;
    audio.play('emote');
  }

  document.getElementById('btn-reset').addEventListener('click', requestResetLevel);
  btnCheckpoint.addEventListener('click', requestCheckpointRespawn);
  btnDebug.addEventListener('click', toggleDebugFly);
  document.getElementById('btn-menu').addEventListener('click', showMenu);
  btnNextLevel.addEventListener('click', () => {
    requestLoadLevel((engine.levelIndex + 1) % W.LEVELS.length);
  });

  btnMute.addEventListener('click', () => {
    audio.muted = !audio.muted;
    btnMute.textContent = audio.muted ? '🔇' : '🔊';
  });

  window.addEventListener('resize', () => renderer.resize());

  // --- MAIN GAME LOOP ---
  function frame(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    accumulator += dt;

    while (accumulator >= W.FIXED_DT) {
      accumulator -= W.FIXED_DT;
      tickCount++;

      if (!gameActive) {
        // Gentle idle animation on title screen
        engine.step([engine.emptyInput(), engine.emptyInput()], W.FIXED_DT);
      } else if (net.mode === 'guest' && net.connected) {
        // Guest sends input to Host; Host drives physics
        if (tickCount % 2 === 0) {
          net.send({ type: 'input', data: getOnlineSinglePlayerInput() });
        }
        // Still gently advance particles locally
        engine.time += W.FIXED_DT;
      } else {
        // Local Co-op or Online Host
        const inputs =
          net.mode === 'host' && net.connected
            ? [getOnlineSinglePlayerInput(), remoteGuestInput]
            : [getLocalP1Input(), getLocalP2Input()];

        const wasComplete = engine.levelComplete;
        const prevCp = engine.activeCheckpoint;
        engine.step(inputs, W.FIXED_DT);

        if (
          (!wasComplete && engine.levelComplete) ||
          prevCp !== engine.activeCheckpoint
        ) {
          updateHUD();
        }

        // Auto-advance after celebratory pause
        if (engine.levelComplete && !autoAdvanceDone && engine.completeTimer > 2.6) {
          autoAdvanceDone = true;
          if (engine.levelIndex < W.LEVELS.length - 1) {
            requestLoadLevel(engine.levelIndex + 1);
          }
        }

        // Broadcast state snapshot to Guest at 30Hz
        if (net.mode === 'host' && net.connected && tickCount % 2 === 0) {
          net.send({ type: 'state', data: engine.getSnapshot() });
        }
      }
    }

    renderer.render(engine);
    requestAnimationFrame(frame);
  }

  buildLevelPills();
  updateHUD();
  requestAnimationFrame(frame);
})(window.Waddle);
