window.Waddle = window.Waddle || {};

(function (W) {
  const P = W.PHYSICS;

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function rectsOverlap(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }

  class GameEngine {
    constructor(audio) {
      this.audio = audio;
      this.levelIndex = 0;
      this.level = null;
      this.worldW = W.VIEW_W;
      this.worldH = W.VIEW_H;
      this.time = 0;
      this.players = [];
      this.crates = [];
      this.buttons = [];
      this.gates = [];
      this.lifts = [];
      this.crumbles = [];
      this.bouncers = [];
      this.hazards = [];
      this.checkpoints = [];
      this.activeCheckpoint = -1;
      this.keys = [];
      this.particles = [];
      this.goal = null;
      this.levelComplete = false;
      this.completeTimer = 0;
      this.respawnFlash = 0;
      this.falls = 0;
      this.prevInputs = [this.emptyInput(), this.emptyInput()];
      this.onEvent = null;
    }

    emptyInput() {
      return {
        left: false,
        right: false,
        up: false,
        down: false,
        jump: false,
        grab: false,
        emote: false,
      };
    }

    emitSound(name) {
      if (this.audio) this.audio.play(name);
      if (this.onEvent) this.onEvent({ type: 'sound', name });
    }

    loadLevel(index) {
      const levels = W.LEVELS;
      this.levelIndex = ((index % levels.length) + levels.length) % levels.length;
      const def = levels[this.levelIndex];
      this.level = def;
      this.worldW = def.width || W.VIEW_W;
      this.worldH = def.height || W.VIEW_H;
      this.time = 0;
      this.levelComplete = false;
      this.completeTimer = 0;
      this.respawnFlash = 0;
      this.falls = 0;
      this.activeCheckpoint = -1;
      this.particles = [];

      this.players = def.spawns.map((sp, i) => ({
        id: i,
        x: sp.x,
        y: sp.y,
        w: P.PENGUIN_W,
        h: P.PENGUIN_H,
        vx: 0,
        vy: 0,
        facing: 1,
        onGround: false,
        onIce: false,
        sliding: false,
        splatTimer: 0,
        stunTimer: 0,
        invulnTimer: 0,
        coyote: 0,
        jumpBuffer: 0,
        standingOnPlayer: -1,
        carrying: null,
        carriedBy: -1,
        tossedTimer: 0,
        scaleX: 1,
        scaleY: 1,
        waddlePhase: 0,
        blinkTimer: 2 + i * 1.4,
        isBlinking: false,
        emote: null,
        emoteTimer: 0,
        emoteIdx: 0,
        inGoal: false,
        wantLob: false,
      }));

      this.crates = (def.crates || []).map((c, idx) => ({
        id: idx,
        x: c.x,
        y: c.y,
        w: P.CRATE_SIZE,
        h: P.CRATE_SIZE,
        vx: 0,
        vy: 0,
        onGround: false,
        carriedBy: -1,
        spawnX: c.x,
        spawnY: c.y,
      }));

      this.buttons = (def.buttons || []).map((b, idx) => ({
        id: idx,
        x: b.x,
        y: b.y,
        w: b.w || 46,
        h: 12,
        color: b.color || 'coral',
        latch: !!b.latch,
        duration: b.duration || 0, // >0 means timed button!
        timer: 0,
        pressed: false,
        latched: false,
        pressAnim: 0,
      }));

      this.gates = (def.gates || []).map((g, idx) => ({
        id: idx,
        x: g.x,
        y: g.y,
        w: g.w,
        h: g.h,
        color: g.color || 'coral',
        kind: g.kind || 'gate',
        openDir: g.openDir || 'up',
        progress: 0,
      }));

      this.lifts = (def.lifts || []).map((l, idx) => ({
        id: idx,
        x1: l.x1,
        y1: l.y1,
        x2: l.x2,
        y2: l.y2,
        x: l.x1,
        y: l.y1,
        prevX: l.x1,
        prevY: l.y1,
        w: l.w || 90,
        h: l.h || 20,
        color: l.color || 'mint',
        speed: l.speed || 135,
        auto: !!l.auto,
        autoDir: 1,
        progress: l.startProgress || 0,
      }));
      for (const l of this.lifts) {
        l.x = l.x1 + (l.x2 - l.x1) * l.progress;
        l.y = l.y1 + (l.y2 - l.y1) * l.progress;
        l.prevX = l.x;
        l.prevY = l.y;
      }

      this.crumbles = (def.crumbles || []).map((c, idx) => ({
        id: idx,
        x: c.x,
        y: c.y,
        w: c.w || 84,
        h: c.h || 20,
        state: 'solid', // 'solid' | 'shaking' | 'gone'
        timer: 0,
        shakeDur: c.shakeDur || 0.65,
        respawnDur: c.respawnDur || 2.5,
      }));

      this.bouncers = (def.bouncers || []).map((b, idx) => ({
        id: idx,
        x: b.x,
        y: b.y,
        w: b.w || 54,
        h: b.h || 16,
        power: b.power || P.BOUNCE_PAD_VEL,
        anim: 0,
      }));

      this.hazards = (def.hazards || []).map((h, idx) => ({
        id: idx,
        x1: h.x1,
        y1: h.y1,
        x2: h.x2,
        y2: h.y2,
        x: h.x1,
        y: h.y1,
        r: h.r || 17,
        speed: h.speed || 140,
        phase: h.phase || 0,
        progress: h.phase || 0,
        dir: 1,
        spin: 0,
      }));

      this.checkpoints = (def.checkpoints || []).map((cp, idx) => ({
        id: idx,
        x: cp.x,
        y: cp.y,
        reached: false,
      }));

      this.keys = (def.keys || []).map((k, idx) => ({
        id: idx,
        x: k.x,
        y: k.y,
        collected: false,
      }));

      this.goal = {
        x: def.goal.x,
        y: def.goal.y,
        w: def.goal.w || 82,
        h: def.goal.h || 74,
      };
    }

    spawnParticles(x, y, count, color, speed = 115, upward = 60, size = 4.5) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const mag = (0.3 + Math.random() * 0.7) * speed;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * mag,
          vy: Math.sin(angle) * mag - upward,
          life: 0.35 + Math.random() * 0.35,
          maxLife: 0.7,
          color,
          size: size * (0.6 + Math.random() * 0.6),
          gravity: 340,
        });
      }
    }

    spawnConfetti(x, y, count = 42) {
      const colors = ['#FF2D46', '#57D6A7', '#FFD15C', '#6CC7F5', '#FFFFFF'];
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 70,
          y: y + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 300,
          vy: -200 - Math.random() * 240,
          life: 1.0 + Math.random() * 0.9,
          maxLife: 1.9,
          color: colors[i % colors.length],
          size: 5 + Math.random() * 4,
          gravity: 320,
        });
      }
    }

    isColorActive(color) {
      return this.buttons.some(
        (b) => b.color === color && (b.pressed || b.latched || b.timer > 0)
      );
    }

    getSolidRects() {
      const solids = [];
      for (const s of this.level.solids) {
        solids.push(s);
      }
      for (const c of this.crumbles) {
        if (c.state !== 'gone') {
          solids.push({
            x: c.x,
            y: c.y,
            w: c.w,
            h: c.h,
            crumbleRef: c,
            style: 'crumble',
          });
        }
      }
      for (const g of this.gates) {
        if (g.kind === 'gate') {
          if (g.progress < 0.85) {
            const shrink = g.progress * (g.openDir === 'up' || g.openDir === 'down' ? g.h : g.w);
            if (g.openDir === 'up') {
              solids.push({ x: g.x, y: g.y, w: g.w, h: Math.max(0, g.h - shrink), isGate: true });
            } else if (g.openDir === 'down') {
              solids.push({ x: g.x, y: g.y + shrink, w: g.w, h: Math.max(0, g.h - shrink), isGate: true });
            } else {
              solids.push({ x: g.x, y: g.y, w: Math.max(0, g.w - shrink), h: g.h, isGate: true });
            }
          }
        } else if (g.kind === 'bridge') {
          if (g.progress > 0.15) {
            solids.push({ x: g.x, y: g.y, w: g.w * g.progress, h: g.h, isBridge: true });
          }
        }
      }
      for (const l of this.lifts) {
        solids.push({
          x: l.x,
          y: l.y,
          w: l.w,
          h: l.h,
          isLift: true,
        });
      }
      return solids;
    }

    step(inputs, dt = W.FIXED_DT) {
      this.time += dt;
      if (this.respawnFlash > 0) this.respawnFlash = Math.max(0, this.respawnFlash - dt);

      // Particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        pt.vy += pt.gravity * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
      }

      if (this.levelComplete) {
        this.completeTimer += dt;
        for (const p of this.players) {
          p.scaleX += (1 - p.scaleX) * 10 * dt;
          p.scaleY += (1 - p.scaleY) * 10 * dt;
          p.waddlePhase += dt * 10;
        }
        return;
      }

      // 1. Update contraptions, crumbles, bouncers, hazards
      this.updateContraptions(dt);
      this.updateCrumbles(dt);
      this.updateHazards(dt);
      for (const b of this.bouncers) {
        if (b.anim > 0) b.anim = Math.max(0, b.anim - dt * 5);
      }

      const solids = this.getSolidRects();

      // 2. Edge-triggered inputs
      const edges = [0, 1].map((i) => {
        const cur = inputs[i] || this.emptyInput();
        const prev = this.prevInputs[i] || this.emptyInput();
        return {
          jumpPressed: cur.jump && !prev.jump,
          jumpReleased: !cur.jump && prev.jump,
          grabPressed: cur.grab && !prev.grab,
          emotePressed: cur.emote && !prev.emote,
        };
      });

      // 3. Emotes & Grab/Toss
      for (let i = 0; i < 2; i++) {
        const p = this.players[i];
        const inp = inputs[i] || this.emptyInput();
        const edge = edges[i];
        p.wantLob = !!inp.up;

        if (p.stunTimer > 0) p.stunTimer = Math.max(0, p.stunTimer - dt);
        if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
        if (p.splatTimer > 0) p.splatTimer = Math.max(0, p.splatTimer - dt);

        if (edge.emotePressed) {
          p.emoteIdx = (p.emoteIdx + 1) % W.EMOTES.length;
          p.emote = W.EMOTES[p.emoteIdx];
          p.emoteTimer = 1.6;
          this.emitSound('emote');
        }
        if (p.emoteTimer > 0) {
          p.emoteTimer -= dt;
          if (p.emoteTimer <= 0) p.emote = null;
        }

        // Blink
        p.blinkTimer -= dt;
        if (p.blinkTimer <= 0) {
          if (p.isBlinking) {
            p.isBlinking = false;
            p.blinkTimer = 2.4 + Math.random() * 2.5;
          } else {
            p.isBlinking = true;
            p.blinkTimer = 0.12;
          }
        }

        if (edge.grabPressed && p.carriedBy === -1 && p.stunTimer <= 0) {
          if (p.carrying) {
            this.performToss(i, inp);
          } else {
            this.tryGrab(i);
          }
        }
      }

      // 4. Moving platforms carry riders
      for (const l of this.lifts) {
        const dx = l.x - l.prevX;
        const dy = l.y - l.prevY;
        if (dx !== 0 || dy !== 0) {
          for (const p of this.players) {
            if (p.carriedBy !== -1) continue;
            if (
              p.onGround &&
              Math.abs(p.y + p.h - l.prevY) < 5 &&
              p.x + p.w > l.prevX + 2 &&
              p.x < l.prevX + l.w - 2
            ) {
              p.x += dx;
              p.y += dy;
            }
          }
          for (const c of this.crates) {
            if (c.carriedBy !== -1) continue;
            if (
              c.onGround &&
              Math.abs(c.y + c.h - l.prevY) < 5 &&
              c.x + c.w > l.prevX + 2 &&
              c.x < l.prevX + l.w - 2
            ) {
              c.x += dx;
              c.y += dy;
            }
          }
        }
      }

      // 5. Crates
      this.updateCrates(solids, dt);

      // 6. Players (bottom player first if stacked)
      for (let i = 0; i < 2; i++) {
        const inp = inputs[i] || this.emptyInput();
        const pl = this.players[i];
        pl.moveDir =
          pl.stunTimer > 0 || pl.splatTimer > 0
            ? 0
            : (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
      }
      const order = this.players[0].standingOnPlayer === 1 ? [1, 0] : [0, 1];
      const prevPlayerX = [this.players[0].x, this.players[1].x];
      const prevPlayerY = [this.players[0].y, this.players[1].y];

      for (const i of order) {
        this.updatePlayer(i, inputs[i] || this.emptyInput(), edges[i], solids, prevPlayerX, prevPlayerY, dt);
      }

      // 6b. Strict post-step anti-overlap pass between the two penguins
      const p0 = this.players[0];
      const p1 = this.players[1];
      if (
        p0.carriedBy === -1 &&
        p1.carriedBy === -1 &&
        p0.standingOnPlayer === -1 &&
        p1.standingOnPlayer === -1 &&
        rectsOverlap(p0, p1)
      ) {
        const c0 = p0.x + p0.w * 0.5;
        const c1 = p1.x + p1.w * 0.5;
        const overlapX =
          Math.min(p0.x + p0.w, p1.x + p1.w) - Math.max(p0.x, p1.x);
        const overlapY =
          Math.min(p0.y + p0.h, p1.y + p1.h) - Math.max(p0.y, p1.y);
        if (overlapX > 0 && overlapY > 4 && overlapX <= overlapY + 12) {
          const half = overlapX * 0.5 + 0.5;
          const dir = c0 <= c1 ? -1 : 1;
          const tryMove = (pl, dx) => {
            const test = { x: clamp(pl.x + dx, 0, this.worldW - pl.w), y: pl.y, w: pl.w, h: pl.h };
            if (!solids.some((s) => rectsOverlap(test, s))) {
              pl.x = test.x;
              return true;
            }
            return false;
          };
          const moved0 = tryMove(p0, dir * half);
          const moved1 = tryMove(p1, -dir * half);
          if (!moved0 && moved1) tryMove(p1, -dir * half);
          if (!moved1 && moved0) tryMove(p0, dir * half);
        }
      }

      // 7. Sync carried objects
      for (let i = 0; i < 2; i++) {
        const p = this.players[i];
        if (!p.carrying) continue;
        if (p.carrying.type === 'player') {
          const other = this.players[p.carrying.index];
          other.x = p.x + (p.w - other.w) * 0.5;
          other.y = p.y - other.h + 7;
          other.vx = p.vx;
          other.vy = p.vy;
          other.facing = p.facing;
          other.onGround = false;
          other.sliding = false;
        } else if (p.carrying.type === 'crate') {
          const c = this.crates[p.carrying.index];
          c.x = p.x + (p.w - c.w) * 0.5;
          c.y = p.y - c.h + 5;
          c.vx = p.vx;
          c.vy = p.vy;
        }
      }

      // 8. Check bounce pads
      for (const b of this.bouncers) {
        const padRect = { x: b.x, y: b.y - 4, w: b.w, h: b.h + 4 };
        for (const p of this.players) {
          if (p.carriedBy !== -1) continue;
          if (p.vy >= -40 && rectsOverlap(p, padRect)) {
            p.vy = b.power;
            p.onGround = false;
            p.standingOnPlayer = -1;
            p.tossedTimer = 0.25;
            p.scaleX = 0.78;
            p.scaleY = 1.28;
            b.anim = 1;
            this.emitSound('boing');
            this.spawnParticles(b.x + b.w / 2, b.y, 10, W.PALETTE.bounceTop, 130, 80, 5);
          }
        }
        for (const c of this.crates) {
          if (c.carriedBy !== -1) continue;
          if (c.vy >= 0 && rectsOverlap(c, padRect)) {
            c.vy = b.power * 0.86;
            c.onGround = false;
            b.anim = 1;
            this.emitSound('boing');
          }
        }
      }

      // 9. Check Knockback Hazards!
      for (const h of this.hazards) {
        for (let i = 0; i < 2; i++) {
          const p = this.players[i];
          if (p.invulnTimer > 0) continue;
          const cx = p.x + p.w / 2;
          const cy = p.y + p.h / 2;
          const dist = Math.hypot(cx - h.x, cy - h.y);
          if (dist < h.r + (p.sliding ? 12 : 16)) {
            // Release carry if knocked!
            if (p.carrying) {
              if (p.carrying.type === 'player') {
                const other = this.players[p.carrying.index];
                other.carriedBy = -1;
                other.vy = -260;
              } else {
                this.crates[p.carrying.index].carriedBy = -1;
              }
              p.carrying = null;
            }
            if (p.carriedBy !== -1) {
              this.players[p.carriedBy].carrying = null;
              p.carriedBy = -1;
            }
            const pushDir = cx >= h.x ? 1 : -1;
            p.vx = pushDir * 330;
            p.vy = -340;
            p.onGround = false;
            p.standingOnPlayer = -1;
            p.stunTimer = 0.42;
            p.invulnTimer = 1.1;
            p.splatTimer = 0.45;
            p.emote = '💢';
            p.emoteTimer = 0.9;
            p.scaleX = 1.3;
            p.scaleY = 0.72;
            this.emitSound('bonk');
            this.spawnParticles(cx, cy, 12, '#FF2D46', 150, 70, 5);
          }
        }
      }

      // 10. Checkpoints
      for (let ci = 0; ci < this.checkpoints.length; ci++) {
        const cp = this.checkpoints[ci];
        if (cp.reached) continue;
        const cpRect = { x: cp.x - 18, y: cp.y - 46, w: 36, h: 46 };
        for (const p of this.players) {
          if (rectsOverlap(p, cpRect)) {
            cp.reached = true;
            this.activeCheckpoint = ci;
            this.emitSound('key');
            this.spawnParticles(cp.x, cp.y - 28, 16, W.PALETTE.heartRed, 130, 90, 5);
            p.emote = '❤️';
            p.emoteTimer = 1.3;
            break;
          }
        }
      }

      // 11. Keys
      for (const k of this.keys) {
        if (k.collected) continue;
        const kRect = { x: k.x - 18, y: k.y - 18, w: 36, h: 36 };
        for (const p of this.players) {
          if (rectsOverlap(p, kRect)) {
            k.collected = true;
            this.emitSound('key');
            this.spawnParticles(k.x, k.y, 18, W.PALETTE.gold, 150, 80, 5.5);
            p.emote = '✨';
            p.emoteTimer = 1.4;
            break;
          }
        }
      }

      // 12. Abyss fall check (respawns at active checkpoint or start!)
      for (let i = 0; i < 2; i++) {
        const p = this.players[i];
        if (p.y > this.worldH + 40) {
          this.respawnPlayer(i);
        }
      }
      for (const c of this.crates) {
        if (c.carriedBy === -1 && c.y > this.worldH + 40) {
          c.x = c.spawnX;
          c.y = c.spawnY;
          c.vx = 0;
          c.vy = 0;
        }
      }

      // 13. Goal Igloo
      const allKeysCollected = this.keys.every((k) => k.collected);
      if (allKeysCollected && this.goal) {
        for (const p of this.players) {
          p.inGoal = rectsOverlap(p, this.goal);
        }
        if (this.players[0].inGoal && this.players[1].inGoal) {
          this.levelComplete = true;
          this.completeTimer = 0;
          this.emitSound('win');
          this.spawnConfetti(this.goal.x + this.goal.w / 2, this.goal.y + 10, 54);
          this.players[0].emote = '❤️';
          this.players[0].emoteTimer = 3.5;
          this.players[1].emote = '❤️';
          this.players[1].emoteTimer = 3.5;
        }
      } else {
        this.players[0].inGoal = false;
        this.players[1].inGoal = false;
      }

      this.prevInputs = [
        Object.assign({}, inputs[0] || this.emptyInput()),
        Object.assign({}, inputs[1] || this.emptyInput()),
      ];
    }

    respawnPlayer(i) {
      this.falls++;
      this.emitSound('splash');
      this.respawnFlash = 0.28;
      const p = this.players[i];
      if (p.carrying) {
        if (p.carrying.type === 'player') {
          this.players[p.carrying.index].carriedBy = -1;
        } else {
          this.crates[p.carrying.index].carriedBy = -1;
        }
        p.carrying = null;
      }
      if (p.carriedBy !== -1) {
        this.players[p.carriedBy].carrying = null;
        p.carriedBy = -1;
      }

      let sx, sy;
      if (this.activeCheckpoint >= 0 && this.checkpoints[this.activeCheckpoint]) {
        const cp = this.checkpoints[this.activeCheckpoint];
        sx = cp.x - 18 + (i === 0 ? -16 : 16);
        sy = cp.y - P.PENGUIN_H - 4;
      } else {
        sx = this.level.spawns[i].x;
        sy = this.level.spawns[i].y;
      }

      this.spawnParticles(p.x + p.w / 2, this.worldH - 12, 14, W.PALETTE.waterTop, 130, 160, 6);
      p.x = sx;
      p.y = sy;
      p.vx = 0;
      p.vy = 0;
      p.standingOnPlayer = -1;
      p.tossedTimer = 0;
      p.stunTimer = 0;
      p.splatTimer = 0.25;
      p.sliding = false;
      p.h = P.PENGUIN_H;
    }

    tryGrab(i) {
      const p = this.players[i];
      const otherIdx = 1 - i;
      const other = this.players[otherIdx];

      if (other.carriedBy === -1 && !other.carrying) {
        const dx = (other.x + other.w / 2) - (p.x + p.w / 2);
        const dy = (other.y + other.h / 2) - (p.y + p.h / 2);
        const closeHorizontal = Math.abs(dx) <= P.GRAB_RANGE_X && Math.abs(dy) <= P.GRAB_RANGE_Y;
        const onHead = other.standingOnPlayer === i;
        if (closeHorizontal || onHead) {
          p.carrying = { type: 'player', index: otherIdx };
          other.carriedBy = i;
          other.standingOnPlayer = -1;
          other.vx = 0;
          other.vy = 0;
          other.sliding = false;
          other.h = P.PENGUIN_H;
          p.scaleX = 1.18;
          p.scaleY = 0.84;
          other.scaleX = 0.88;
          other.scaleY = 1.14;
          this.emitSound('grab');
          this.spawnParticles(p.x + p.w / 2, p.y, 6, '#FFFFFF', 70, 40, 4);
          return;
        }
      }

      for (let ci = 0; ci < this.crates.length; ci++) {
        const c = this.crates[ci];
        if (c.carriedBy !== -1) continue;
        const dx = (c.x + c.w / 2) - (p.x + p.w / 2);
        const dy = (c.y + c.h / 2) - (p.y + p.h / 2);
        if (Math.abs(dx) <= P.GRAB_RANGE_X && Math.abs(dy) <= P.GRAB_RANGE_Y + 8) {
          p.carrying = { type: 'crate', index: ci };
          c.carriedBy = i;
          p.scaleX = 1.16;
          p.scaleY = 0.86;
          this.emitSound('grab');
          return;
        }
      }
    }

    getTossVelocity(p, isLob, isCrate) {
      if (isCrate) {
        return {
          vx: p.facing * (isLob ? P.CRATE_LOB_VX : P.CRATE_TOSS_VX) + p.vx * 0.25,
          vy: isLob ? P.CRATE_LOB_VY : P.CRATE_TOSS_VY,
        };
      }
      return {
        vx: p.facing * (isLob ? P.LOB_VX : P.TOSS_VX) + p.vx * 0.25,
        vy: isLob ? P.LOB_VY : P.TOSS_VY,
      };
    }

    performToss(i, inp) {
      const p = this.players[i];
      const carried = p.carrying;
      if (!carried) return;

      const isLob = !!inp.up;
      p.carrying = null;
      p.scaleX = 0.84;
      p.scaleY = 1.18;

      if (carried.type === 'player') {
        const other = this.players[carried.index];
        const vel = this.getTossVelocity(p, isLob, false);
        other.carriedBy = -1;
        other.x = clamp(p.x + (p.w - other.w) * 0.5 + p.facing * 8, 0, this.worldW - other.w);
        other.y = p.y - other.h - 2;
        other.vx = vel.vx;
        other.vy = vel.vy;
        other.tossedTimer = 0.45;
        other.scaleX = 0.8;
        other.scaleY = 1.24;
        other.emote = '❗';
        other.emoteTimer = 0.7;
        this.emitSound('toss');
        this.spawnParticles(other.x + other.w / 2, other.y + other.h, 10, '#FFFFFF', 110, 40, 5);
      } else if (carried.type === 'crate') {
        const c = this.crates[carried.index];
        const vel = this.getTossVelocity(p, isLob, true);
        c.carriedBy = -1;
        c.x = clamp(p.x + (p.w - c.w) * 0.5 + p.facing * 8, 0, this.worldW - c.w);
        c.y = p.y - c.h - 2;
        c.vx = vel.vx;
        c.vy = vel.vy;
        this.emitSound('toss');
      }
    }

    updateContraptions(dt) {
      for (const b of this.buttons) {
        const triggerRect = { x: b.x + 2, y: b.y - 6, w: b.w - 4, h: b.h + 6 };
        let pressed = false;
        for (const p of this.players) {
          if (p.carriedBy !== -1) continue;
          if (rectsOverlap(p, triggerRect)) {
            pressed = true;
            break;
          }
        }
        if (!pressed) {
          for (const c of this.crates) {
            if (c.carriedBy !== -1) continue;
            if (rectsOverlap(c, triggerRect)) {
              pressed = true;
              break;
            }
          }
        }
        if (pressed && !b.pressed && !b.latched) {
          this.emitSound('button');
        }
        b.pressed = pressed;
        if (pressed && b.latch) b.latched = true;
        if (b.duration > 0) {
          if (pressed) b.timer = b.duration;
          else if (b.timer > 0) b.timer = Math.max(0, b.timer - dt);
        }
        const active = b.pressed || b.latched || b.timer > 0;
        b.pressAnim += ((active ? 1 : 0) - b.pressAnim) * Math.min(1, dt * 16);
      }

      for (const g of this.gates) {
        const active = this.isColorActive(g.color);
        const speed = 3.2;
        g.progress = active
          ? Math.min(1, g.progress + speed * dt)
          : Math.max(0, g.progress - speed * dt);
      }

      for (const l of this.lifts) {
        l.prevX = l.x;
        l.prevY = l.y;
        const dist = Math.hypot(l.x2 - l.x1, l.y2 - l.y1) || 1;
        const stepProgress = (l.speed / dist) * dt;
        if (l.auto) {
          l.progress += l.autoDir * stepProgress;
          if (l.progress >= 1) {
            l.progress = 1;
            l.autoDir = -1;
          } else if (l.progress <= 0) {
            l.progress = 0;
            l.autoDir = 1;
          }
        } else {
          const active = this.isColorActive(l.color);
          l.progress = active
            ? Math.min(1, l.progress + stepProgress)
            : Math.max(0, l.progress - stepProgress);
        }
        l.x = l.x1 + (l.x2 - l.x1) * l.progress;
        l.y = l.y1 + (l.y2 - l.y1) * l.progress;
      }
    }

    updateCrumbles(dt) {
      for (const c of this.crumbles) {
        if (c.state === 'shaking') {
          c.timer -= dt;
          if (c.timer <= 0) {
            c.state = 'gone';
            c.timer = c.respawnDur;
            this.emitSound('crumble');
            this.spawnParticles(c.x + c.w / 2, c.y + c.h / 2, 12, '#DDE6F0', 110, 30, 5);
          }
        } else if (c.state === 'gone') {
          c.timer -= dt;
          if (c.timer <= 0) {
            c.state = 'solid';
            c.timer = 0;
          }
        }
      }
    }

    updateHazards(dt) {
      for (const h of this.hazards) {
        const dist = Math.hypot(h.x2 - h.x1, h.y2 - h.y1) || 1;
        h.progress += h.dir * (h.speed / dist) * dt;
        if (h.progress >= 1) {
          h.progress = 1;
          h.dir = -1;
        } else if (h.progress <= 0) {
          h.progress = 0;
          h.dir = 1;
        }
        h.x = h.x1 + (h.x2 - h.x1) * h.progress;
        h.y = h.y1 + (h.y2 - h.y1) * h.progress;
        h.spin += h.dir * dt * 6;
      }
    }

    updateCrates(solids, dt) {
      for (const c of this.crates) {
        if (c.carriedBy !== -1) continue;
        c.vy = Math.min(P.MAX_FALL, c.vy + P.GRAVITY * dt);
        if (c.onGround) {
          const fric = 1400 * dt;
          if (Math.abs(c.vx) <= fric) c.vx = 0;
          else c.vx -= Math.sign(c.vx) * fric;
        } else {
          c.vx *= 1 - 0.5 * dt;
        }

        c.x = clamp(c.x + c.vx * dt, 0, this.worldW - c.w);
        for (const s of solids) {
          if (rectsOverlap(c, s)) {
            if (c.vx > 0) c.x = s.x - c.w;
            else if (c.vx < 0) c.x = s.x + s.w;
            c.vx = 0;
          }
        }

        c.onGround = false;
        c.y += c.vy * dt;
        for (const s of solids) {
          if (rectsOverlap(c, s)) {
            if (c.vy > 0) {
              c.y = s.y - c.h;
              c.vy = 0;
              c.onGround = true;
            } else if (c.vy < 0) {
              c.y = s.y + s.h;
              c.vy = 0;
            }
          }
        }
      }
    }

    updatePlayer(i, inp, edge, solids, prevPlayerX, prevPlayerY, dt) {
      const p = this.players[i];
      const otherIdx = 1 - i;
      const other = this.players[otherIdx];

      p.scaleX += (1 - p.scaleX) * Math.min(1, dt * 13);
      p.scaleY += (1 - p.scaleY) * Math.min(1, dt * 13);

      if (p.carriedBy !== -1) {
        p.waddlePhase += dt * 11;
        if (edge.jumpPressed) {
          const carrier = this.players[p.carriedBy];
          carrier.carrying = null;
          p.carriedBy = -1;
          p.vy = P.ESCAPE_JUMP_VEL;
          p.vx = (inp.right ? 1 : inp.left ? -1 : 0) * 185;
          p.scaleX = 0.84;
          p.scaleY = 1.2;
          this.emitSound('jump');
        }
        return;
      }

      if (p.standingOnPlayer === otherIdx && other.carriedBy === -1) {
        const dx = other.x - prevPlayerX[otherIdx];
        const dy = other.y - prevPlayerY[otherIdx];
        p.x += dx;
        p.y += dy;
        if (dy < 0) {
          // Rider inherits upward jump momentum smoothly unless blocked by ceiling
          for (const s of solids) {
            if (rectsOverlap(p, s)) {
              p.y = s.y + s.h;
              break;
            }
          }
        }
      }

      // Belly-flop / Slide toggle (Down key or splatTimer!)
      const wantsSlide = (!!inp.down && p.onGround && !p.carrying) || p.splatTimer > 0;
      if (wantsSlide && !p.sliding) {
        p.sliding = true;
        const diff = P.PENGUIN_H - P.PENGUIN_SLIDE_H;
        p.y += diff;
        p.h = P.PENGUIN_SLIDE_H;
        if (Math.abs(p.vx) > 60 && p.splatTimer <= 0) {
          p.vx = Math.sign(p.vx) * Math.max(Math.abs(p.vx), 270);
        }
      } else if (!wantsSlide && p.sliding) {
        const diff = P.PENGUIN_H - P.PENGUIN_SLIDE_H;
        const standTest = { x: p.x, y: p.y - diff, w: p.w, h: P.PENGUIN_H };
        const blockedAbove = solids.some((s) => rectsOverlap(standTest, s));
        if (!blockedAbove) {
          p.sliding = false;
          p.y -= diff;
          p.h = P.PENGUIN_H;
        }
      }

      const wasOnGround = p.onGround;
      if (p.onGround) p.coyote = P.COYOTE_TIME;
      else p.coyote = Math.max(0, p.coyote - dt);

      if (edge.jumpPressed && p.stunTimer <= 0) p.jumpBuffer = P.JUMP_BUFFER;
      else p.jumpBuffer = Math.max(0, p.jumpBuffer - dt);

      if (p.tossedTimer > 0) p.tossedTimer = Math.max(0, p.tossedTimer - dt);

      // Horizontal movement
      const moveDir = p.stunTimer > 0 || p.splatTimer > 0 ? 0 : (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
      const maxSpd = p.carrying ? P.CARRY_MAX_SPEED : p.sliding ? P.SLIDE_MAX_SPEED : P.MAX_SPEED;
      const accel = p.onGround
        ? p.onIce
          ? P.ICE_ACCEL
          : p.sliding
          ? P.ICE_ACCEL * 0.7
          : P.MOVE_ACCEL
        : p.tossedTimer > 0
        ? P.AIR_ACCEL * 0.45
        : P.AIR_ACCEL;

      if (moveDir !== 0) {
        p.facing = moveDir;
        p.vx += moveDir * accel * dt;
        if (p.tossedTimer <= 0 && !p.sliding) {
          p.vx = clamp(p.vx, -maxSpd, maxSpd);
        } else {
          p.vx = clamp(p.vx, -Math.max(maxSpd, Math.abs(p.vx)), Math.max(maxSpd, Math.abs(p.vx)));
        }
        if (p.onGround && !p.sliding) p.waddlePhase += dt * 13;
      } else {
        const fric = p.onGround
          ? p.onIce
            ? P.ICE_FRICTION
            : p.sliding
            ? P.SLIDE_FRICTION
            : P.GROUND_FRICTION
          : P.AIR_FRICTION;
        const drop = fric * dt;
        if (Math.abs(p.vx) <= drop) p.vx = 0;
        else p.vx -= Math.sign(p.vx) * drop;
        if (p.onGround) p.waddlePhase *= 0.82;
      }

      // Jump
      if (p.jumpBuffer > 0 && p.coyote > 0 && p.stunTimer <= 0) {
        // Stand up cleanly on jump
        if (p.sliding) {
          const diff = P.PENGUIN_H - P.PENGUIN_SLIDE_H;
          p.y -= diff;
          p.h = P.PENGUIN_H;
          p.sliding = false;
        }
        const bouncingOffPartner = p.standingOnPlayer === otherIdx;
        if (bouncingOffPartner) {
          p.vy = P.HEAD_BOUNCE_VEL;
          other.scaleX = 1.28;
          other.scaleY = 0.72;
          this.emitSound('boing');
          this.spawnParticles(p.x + p.w / 2, p.y + p.h, 8, W.PALETTE.gold, 110, 50, 5);
        } else {
          p.vy = p.carrying ? P.CARRY_JUMP_VEL : P.JUMP_VEL;
          this.emitSound('jump');
          this.spawnParticles(p.x + p.w / 2, p.y + p.h, 5, '#FFFFFF', 75, 25, 4);
        }
        p.onGround = false;
        p.onIce = false;
        p.standingOnPlayer = -1;
        p.coyote = 0;
        p.jumpBuffer = 0;
        p.scaleX = 0.82;
        p.scaleY = 1.22;
      }

      if (edge.jumpReleased && p.vy < -200 && p.tossedTimer <= 0) {
        p.vy *= 0.55;
      }

      p.vy = Math.min(P.MAX_FALL, p.vy + P.GRAVITY * dt);

      const crateSolids = this.crates
        .filter((c) => c.carriedBy === -1)
        .map((c) => ({ x: c.x, y: c.y, w: c.w, h: c.h, crateRef: c }));

      // --- HORIZONTAL ---
      p.x += p.vx * dt;
      if (p.x < 0) {
        p.x = 0;
        p.vx = 0;
      } else if (p.x + p.w > this.worldW) {
        p.x = this.worldW - p.w;
        p.vx = 0;
      }

      for (const s of solids) {
        if (rectsOverlap(p, s)) {
          if (p.vx > 0) p.x = s.x - p.w;
          else if (p.vx < 0) p.x = s.x + s.w;
          p.vx = 0;
        }
      }

      // Solid player-to-player horizontal collision:
      // - If running into each other (opposite inputs), cancel both movements!
      // - Otherwise, gently push the standing/same-direction partner.
      if (
        other.carriedBy === -1 &&
        p.carriedBy === -1 &&
        p.standingOnPlayer !== otherIdx &&
        other.standingOnPlayer !== i &&
        rectsOverlap(p, other)
      ) {
        const overlapFromTop = p.y + p.h - other.y;
        const overlapFromBottom = other.y + other.h - p.y;
        if (overlapFromTop > 10 && overlapFromBottom > 10) {
          const pCenter = p.x + p.w * 0.5;
          const oCenter = other.x + other.w * 0.5;
          const movingRightIntoOther = p.vx > 0 || (p.vx === 0 && pCenter < oCenter);

          if (movingRightIntoOther) {
            const opposing = other.moveDir < 0 || other.vx < -20;
            if (opposing) {
              // Head-on clash: cancel each other's horizontal movement
              p.x = other.x - p.w;
              p.vx = 0;
              other.vx = 0;
            } else {
              const push = Math.min(p.x + p.w - other.x, 145 * dt);
              if (push > 0) {
                const testOther = { x: other.x + push, y: other.y, w: other.w, h: other.h };
                const blocked =
                  testOther.x + testOther.w > this.worldW ||
                  solids.some((s) => rectsOverlap(testOther, s));
                if (!blocked) {
                  other.x += push;
                  other.vx = Math.max(other.vx, 115);
                }
              }
              p.x = other.x - p.w;
              if (p.vx > 0) p.vx = Math.min(p.vx, other.vx);
            }
          } else {
            const opposing = other.moveDir > 0 || other.vx > 20;
            if (opposing) {
              // Head-on clash: cancel each other's horizontal movement
              p.x = other.x + other.w;
              p.vx = 0;
              other.vx = 0;
            } else {
              const push = Math.min(other.x + other.w - p.x, 145 * dt);
              if (push > 0) {
                const testOther = { x: other.x - push, y: other.y, w: other.w, h: other.h };
                const blocked =
                  testOther.x < 0 || solids.some((s) => rectsOverlap(testOther, s));
                if (!blocked) {
                  other.x -= push;
                  other.vx = Math.min(other.vx, -115);
                }
              }
              p.x = other.x + other.w;
              if (p.vx < 0) p.vx = Math.max(p.vx, other.vx);
            }
          }
        }
      }

      for (const cs of crateSolids) {
        if (rectsOverlap(p, cs)) {
          const c = cs.crateRef;
          if (p.vx > 0) {
            c.vx = Math.max(c.vx, 125);
            p.x = c.x - p.w;
          } else if (p.vx < 0) {
            c.vx = Math.min(c.vx, -125);
            p.x = c.x + c.w;
          }
        }
      }

      // --- VERTICAL ---
      const prevBottom = p.y + p.h;
      const impactVy = p.vy;
      p.y += p.vy * dt;
      p.onGround = false;
      p.onIce = false;
      p.standingOnPlayer = -1;

      for (const s of solids) {
        if (rectsOverlap(p, s)) {
          if (p.vy >= 0) {
            p.y = s.y - p.h;
            if (!wasOnGround && impactVy > 180) {
              p.scaleX = 1.24;
              p.scaleY = 0.78;
              if (impactVy > 690) {
                // Big belly-flop splat on long fall!
                p.splatTimer = 0.45;
                p.emote = '💦';
                p.emoteTimer = 0.9;
                this.emitSound('bonk');
                this.spawnParticles(p.x + p.w / 2, p.y + p.h, 10, '#FFFFFF', 120, 40, 5);
              } else {
                this.emitSound('land');
                this.spawnParticles(p.x + p.w / 2, p.y + p.h, 5, '#FFFFFF', 70, 20, 4);
              }
            }
            p.vy = 0;
            p.onGround = true;
            p.onIce = s.style === 'ice';
            p.tossedTimer = 0;

            // Trigger crumbling platform!
            if (s.crumbleRef && s.crumbleRef.state === 'solid') {
              s.crumbleRef.state = 'shaking';
              s.crumbleRef.timer = s.crumbleRef.shakeDur;
            }
          } else if (p.vy < 0) {
            p.y = s.y + s.h;
            p.vy = 0;
          }
        }
      }

      // Crates
      for (const cs of crateSolids) {
        if (rectsOverlap(p, cs)) {
          if (p.vy >= 0 && prevBottom <= cs.y + 12) {
            p.y = cs.y - p.h;
            if (!wasOnGround && impactVy > 180) {
              p.scaleX = 1.2;
              p.scaleY = 0.82;
              this.emitSound('land');
            }
            p.vy = 0;
            p.onGround = true;
            p.tossedTimer = 0;
          } else if (p.vy < 0) {
            p.y = cs.y + cs.h;
            p.vy = 0;
          }
        }
      }

      // Stack on partner's head OR bump underneath their feet (solid vertical collision!)
      if (other.carriedBy === -1 && (!p.carrying || p.carrying.type !== 'player')) {
        const overlapX = p.x + p.w - 4 > other.x && p.x + 4 < other.x + other.w;
        const headY = other.y + 3;
        if (overlapX && p.vy >= 0 && prevBottom <= headY + 14 && p.y + p.h >= headY) {
          p.y = headY - p.h;
          if (!wasOnGround && impactVy > 140) {
            p.scaleX = 1.18;
            p.scaleY = 0.84;
            other.scaleX = 1.24;
            other.scaleY = 0.78;
            this.emitSound('land');
          }
          p.vy = 0;
          p.onGround = true;
          p.standingOnPlayer = otherIdx;
          p.tossedTimer = 0;
        } else if (
          overlapX &&
          p.vy < 0 &&
          p.y < other.y + other.h &&
          p.y + p.h > other.y + other.h &&
          p.standingOnPlayer !== otherIdx &&
          other.standingOnPlayer !== i
        ) {
          // Bump head on partner's feet from underneath (only when they aren't riding our head!)
          p.y = other.y + other.h;
          p.vy = 0;
        }
      }
    }

    getSnapshot() {
      return {
        levelIndex: this.levelIndex,
        time: this.time,
        levelComplete: this.levelComplete,
        completeTimer: this.completeTimer,
        respawnFlash: this.respawnFlash,
        falls: this.falls,
        activeCheckpoint: this.activeCheckpoint,
        players: this.players.map((p) => ({
          x: Math.round(p.x * 10) / 10,
          y: Math.round(p.y * 10) / 10,
          h: p.h,
          vx: Math.round(p.vx),
          vy: Math.round(p.vy),
          facing: p.facing,
          onGround: p.onGround,
          onIce: p.onIce,
          sliding: p.sliding,
          splatTimer: Math.round(p.splatTimer * 100) / 100,
          stunTimer: Math.round(p.stunTimer * 100) / 100,
          invulnTimer: Math.round(p.invulnTimer * 100) / 100,
          standingOnPlayer: p.standingOnPlayer,
          carrying: p.carrying,
          carriedBy: p.carriedBy,
          tossedTimer: p.tossedTimer,
          scaleX: Math.round(p.scaleX * 100) / 100,
          scaleY: Math.round(p.scaleY * 100) / 100,
          waddlePhase: Math.round(p.waddlePhase * 100) / 100,
          isBlinking: p.isBlinking,
          emote: p.emote,
          emoteTimer: p.emoteTimer,
          inGoal: p.inGoal,
          wantLob: p.wantLob,
        })),
        crates: this.crates.map((c) => ({
          x: Math.round(c.x * 10) / 10,
          y: Math.round(c.y * 10) / 10,
          carriedBy: c.carriedBy,
        })),
        buttons: this.buttons.map((b) => ({
          pressed: b.pressed,
          latched: b.latched,
          timer: Math.round(b.timer * 100) / 100,
          pressAnim: Math.round(b.pressAnim * 100) / 100,
        })),
        gates: this.gates.map((g) => ({
          progress: Math.round(g.progress * 100) / 100,
        })),
        lifts: this.lifts.map((l) => ({
          x: Math.round(l.x * 10) / 10,
          y: Math.round(l.y * 10) / 10,
          progress: Math.round(l.progress * 100) / 100,
        })),
        crumbles: this.crumbles.map((c) => ({
          state: c.state,
          timer: Math.round(c.timer * 100) / 100,
        })),
        bouncers: this.bouncers.map((b) => Math.round(b.anim * 100) / 100),
        hazards: this.hazards.map((h) => ({
          x: Math.round(h.x * 10) / 10,
          y: Math.round(h.y * 10) / 10,
          spin: Math.round(h.spin * 100) / 100,
        })),
        checkpoints: this.checkpoints.map((cp) => cp.reached),
        keys: this.keys.map((k) => k.collected),
      };
    }

    applySnapshot(snap) {
      if (snap.levelIndex !== this.levelIndex) {
        this.loadLevel(snap.levelIndex);
      }
      this.time = snap.time;
      this.levelComplete = snap.levelComplete;
      this.completeTimer = snap.completeTimer;
      this.respawnFlash = snap.respawnFlash;
      this.falls = snap.falls || 0;
      this.activeCheckpoint = snap.activeCheckpoint ?? -1;

      for (let i = 0; i < this.players.length; i++) Object.assign(this.players[i], snap.players[i]);
      for (let i = 0; i < this.crates.length; i++) if (snap.crates[i]) Object.assign(this.crates[i], snap.crates[i]);
      for (let i = 0; i < this.buttons.length; i++) if (snap.buttons[i]) Object.assign(this.buttons[i], snap.buttons[i]);
      for (let i = 0; i < this.gates.length; i++) if (snap.gates[i]) this.gates[i].progress = snap.gates[i].progress;
      for (let i = 0; i < this.lifts.length; i++) if (snap.lifts[i]) Object.assign(this.lifts[i], snap.lifts[i]);
      for (let i = 0; i < this.crumbles.length; i++) if (snap.crumbles[i]) Object.assign(this.crumbles[i], snap.crumbles[i]);
      for (let i = 0; i < this.bouncers.length; i++) if (snap.bouncers[i] !== undefined) this.bouncers[i].anim = snap.bouncers[i];
      for (let i = 0; i < this.hazards.length; i++) if (snap.hazards[i]) Object.assign(this.hazards[i], snap.hazards[i]);
      for (let i = 0; i < this.checkpoints.length; i++) if (snap.checkpoints[i] !== undefined) this.checkpoints[i].reached = snap.checkpoints[i];
      for (let i = 0; i < this.keys.length; i++) if (snap.keys[i] !== undefined) this.keys[i].collected = snap.keys[i];
    }
  }

  W.GameEngine = GameEngine;
})(window.Waddle);
