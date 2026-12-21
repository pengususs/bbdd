window.Waddle = window.Waddle || {};

(function (W) {
  const PAL = W.PALETTE;
  const P = W.PHYSICS;

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawStickerHeart(ctx, x, y, size, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const s = size;
    const heartPath = () => {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s * 0.9, -s * 0.2, -s * 0.65, -s * 0.95, 0, -s * 0.32);
      ctx.bezierCurveTo(s * 0.65, -s * 0.95, s * 0.9, -s * 0.2, 0, s * 0.35);
      ctx.closePath();
    };
    // White sticker border
    heartPath();
    ctx.strokeStyle = PAL.stickerWhite;
    ctx.lineWidth = 5.5;
    ctx.stroke();
    // Red fill + black ink outline
    heartPath();
    ctx.fillStyle = PAL.heartRed;
    ctx.fill();
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.restore();
  }

  class GameRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.cam = { x: 0, y: 0, zoom: 1, initialized: false, anchorX: [0, 0], anchorY: [0, 0] };
      this.focusPlayerId = -1; // -1 = shared local camera, 0 = Online Dee, 1 = Online Doo
      this.lastLevelIndex = -1;
      this.stars = Array.from({ length: 55 }, () => ({
        x: Math.random() * W.VIEW_W,
        y: Math.random() * W.VIEW_H * 0.78,
        r: 1 + Math.random() * 1.8,
        twinkle: Math.random() * Math.PI * 2,
      }));
      this.snowflakes = Array.from({ length: 40 }, () => ({
        x: Math.random() * W.VIEW_W,
        y: Math.random() * W.VIEW_H,
        r: 1.5 + Math.random() * 2.4,
        speed: 18 + Math.random() * 24,
        drift: Math.random() * Math.PI * 2,
      }));
      this.resize();
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = W.VIEW_W * dpr;
      this.canvas.height = W.VIEW_H * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    updateCamera(engine) {
      const p0 = engine.players[0];
      const p1 = engine.players[1];
      if (!p0 || !p1) return;

      const isNewLevel = !this.cam.initialized || this.lastLevelIndex !== engine.levelIndex;
      if (isNewLevel) {
        this.cam.anchorX = [p0.x + p0.w * 0.5, p1.x + p1.w * 0.5];
        this.cam.anchorY = [p0.y + p0.h * 0.5, p1.y + p1.h * 0.5];
      } else {
        // Horizontal ±55px micro-deadzone (prevents screen jiggle when nudging on small ledges)
        // + Vertical ground-snap deadzone (prevents jump-bobbing)
        [p0, p1].forEach((p, idx) => {
          const px = p.x + p.w * 0.5;
          const dx = px - this.cam.anchorX[idx];
          const deadX = engine.debugFly ? 0 : 55;
          if (Math.abs(dx) > deadX) {
            this.cam.anchorX[idx] += (dx - Math.sign(dx) * deadX) * 0.25;
          }

          const py = p.y + p.h * 0.5;
          if (p.onGround || engine.debugFly) {
            this.cam.anchorY[idx] += (py - this.cam.anchorY[idx]) * 0.14;
          } else {
            const dy = py - this.cam.anchorY[idx];
            const deadY = 125;
            if (Math.abs(dy) > deadY) {
              this.cam.anchorY[idx] += (dy - Math.sign(dy) * deadY) * 0.16;
            }
          }
        });
      }

      // ONLINE MODE: Independent 1.0x camera focused on YOUR penguin (zero partner-fall whiplash!)
      if (this.focusPlayerId === 0 || this.focusPlayerId === 1) {
        const targetZoom = 1;
        const viewWorldW = W.VIEW_W / targetZoom;
        const viewWorldH = W.VIEW_H / targetZoom;
        const myX = this.cam.anchorX[this.focusPlayerId];
        const myY = this.cam.anchorY[this.focusPlayerId];

        const targetX =
          engine.worldW <= viewWorldW
            ? (engine.worldW - viewWorldW) * 0.5
            : clamp(myX - viewWorldW * 0.5, 0, engine.worldW - viewWorldW);
        const targetY =
          engine.worldH <= viewWorldH
            ? (engine.worldH - viewWorldH) * 0.5
            : clamp(myY - viewWorldH * 0.54, 0, engine.worldH - viewWorldH);

        if (isNewLevel) {
          this.cam.zoom = 1;
          this.cam.x = targetX;
          this.cam.y = targetY;
          this.cam.initialized = true;
          this.lastLevelIndex = engine.levelIndex;
        } else {
          this.cam.zoom += (1 - this.cam.zoom) * 0.1;
          this.cam.x += (targetX - this.cam.x) * 0.1;
          this.cam.y += (targetY - this.cam.y) * 0.08;
        }
        return;
      }

      // LOCAL MODE: Shared camera with horizontal & vertical deadzones + smooth zoom deadband
      const midX = (this.cam.anchorX[0] + this.cam.anchorX[1]) * 0.5;
      const midY = (this.cam.anchorY[0] + this.cam.anchorY[1]) * 0.5;

      const distX = Math.abs(p0.x - p1.x);
      const distY = Math.abs(this.cam.anchorY[0] - this.cam.anchorY[1]);
      const padX = 280;
      const padY = 230;

      const needZoomX = distX + padX > W.VIEW_W ? W.VIEW_W / (distX + padX) : 1;
      const needZoomY = distY + padY > W.VIEW_H ? W.VIEW_H / (distY + padY) : 1;
      const minZoom = Math.max(0.62, Math.min(W.VIEW_W / engine.worldW, W.VIEW_H / engine.worldH));
      const rawTargetZoom = clamp(Math.min(1, needZoomX, needZoomY), minZoom, 1);

      if (isNewLevel) {
        this.cam.zoom = rawTargetZoom;
        const viewWorldW = W.VIEW_W / this.cam.zoom;
        const viewWorldH = W.VIEW_H / this.cam.zoom;
        this.cam.x =
          engine.worldW <= viewWorldW
            ? (engine.worldW - viewWorldW) * 0.5
            : clamp(midX - viewWorldW * 0.5, 0, engine.worldW - viewWorldW);
        this.cam.y =
          engine.worldH <= viewWorldH
            ? (engine.worldH - viewWorldH) * 0.5
            : clamp(midY - viewWorldH * 0.54, 0, engine.worldH - viewWorldH);
        this.cam.initialized = true;
        this.lastLevelIndex = engine.levelIndex;
        return;
      }

      const zoomDiff = rawTargetZoom - this.cam.zoom;
      if (zoomDiff < -0.025) {
        this.cam.zoom += zoomDiff * 0.045;
      } else if (zoomDiff > 0.06 || (rawTargetZoom === 1 && zoomDiff > 0.015)) {
        this.cam.zoom += zoomDiff * 0.025;
      }
      if (Math.abs(1 - this.cam.zoom) < 0.005 && rawTargetZoom === 1) {
        this.cam.zoom = 1;
      }

      const viewWorldW = W.VIEW_W / this.cam.zoom;
      const viewWorldH = W.VIEW_H / this.cam.zoom;

      const targetX =
        engine.worldW <= viewWorldW
          ? (engine.worldW - viewWorldW) * 0.5
          : clamp(midX - viewWorldW * 0.5, 0, engine.worldW - viewWorldW);

      const targetY =
        engine.worldH <= viewWorldH
          ? (engine.worldH - viewWorldH) * 0.5
          : clamp(midY - viewWorldH * 0.54, 0, engine.worldH - viewWorldH);

      this.cam.x += (targetX - this.cam.x) * 0.08;
      this.cam.y += (targetY - this.cam.y) * 0.065;
    }

    render(engine) {
      const ctx = this.ctx;
      const lvl = engine.level;
      if (!lvl) return;

      this.updateCamera(engine);

      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // 1. Screen-space crisp dark/twilight backdrop (makes white-bordered stickers pop!)
      this.drawBackground(ctx, lvl.theme, engine.time);

      // 2. World-space camera transform
      ctx.save();
      ctx.scale(this.cam.zoom, this.cam.zoom);
      ctx.translate(-this.cam.x, -this.cam.y);

      // Water at bottom of world
      this.drawWater(ctx, engine.worldW, engine.worldH, engine.time);

      // Lift tracks
      for (const l of engine.lifts) this.drawLiftTrack(ctx, l);

      // Solid platforms
      for (const s of lvl.solids) this.drawPlatform(ctx, s);

      // Slopes (toboggan ramps!)
      for (const sl of engine.slopes) this.drawSlope(ctx, sl);

      // Catapult Seesaws
      for (const sw of engine.seesaws) this.drawSeesaw(ctx, sw);

      // Linked Portals
      for (const pt of engine.portals) this.drawPortal(ctx, pt, engine.time);

      // Crumbling platforms
      for (const c of engine.crumbles) this.drawCrumble(ctx, c, engine.time);

      // Gates & bridges
      for (const g of engine.gates) this.drawGateOrBridge(ctx, g);

      // Lifts
      for (const l of engine.lifts) this.drawLift(ctx, l);

      // Bounce pads
      for (const b of engine.bouncers) this.drawBouncer(ctx, b);

      // Buttons (with timed countdown bar!)
      for (const b of engine.buttons) this.drawButton(ctx, b);

      // Checkpoints
      for (const cp of engine.checkpoints) this.drawCheckpoint(ctx, cp, engine.time);

      // Goal Igloo
      const unlocked = engine.keys.every((k) => k.collected);
      this.drawGoalIgloo(ctx, engine.goal, unlocked, engine.time, engine.levelComplete);

      // Golden Fish Keys
      for (const k of engine.keys) {
        if (!k.collected) this.drawFishKey(ctx, k, engine.time);
      }

      // Grounded Crates
      for (const c of engine.crates) {
        if (c.carriedBy === -1) this.drawCrate(ctx, c);
      }

      // Knockback Hazards (Spiky Snowballs)
      for (const h of engine.hazards) this.drawHazard(ctx, h);

      // Toss Trajectory Preview
      for (const p of engine.players) {
        if (p.carrying && !engine.levelComplete) {
          this.drawTossPreview(ctx, engine, p);
        }
      }

      // Rope Tether (drawn right behind the two penguins!)
      if (engine.tether) {
        this.drawTether(ctx, engine);
      }

      // Chibi Sticker Penguins!
      const drawOrder = engine.players[0].carriedBy !== -1 ? [1, 0] : [0, 1];
      for (const idx of drawOrder) {
        const p = engine.players[idx];
        this.drawStickerPenguin(ctx, p, W.PENGUINS[idx], engine.time);
        if (p.carrying && p.carrying.type === 'crate') {
          this.drawCrate(ctx, engine.crates[p.carrying.index]);
        }
      }

      // Particles
      for (const pt of engine.particles) {
        const alpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore(); // End world-space camera

      // 3. Screen-space effects & overlays
      if (engine.respawnFlash > 0) {
        ctx.fillStyle = `rgba(108, 199, 245, ${engine.respawnFlash * 0.6})`;
        ctx.fillRect(0, 0, W.VIEW_W, W.VIEW_H);
      }

      // Off-screen partner indicator arrow in Online Mode!
      if (this.focusPlayerId === 0 || this.focusPlayerId === 1) {
        this.drawPartnerIndicator(ctx, engine, 1 - this.focusPlayerId);
      }

      // Mini height / progress indicator on vertical levels
      if (engine.worldH > 800) {
        this.drawAltitudeBar(ctx, engine);
      }

      // Debug Fly Mode banner badge
      if (engine.debugFly) {
        ctx.save();
        roundRectPath(ctx, 14, 14, 248, 30, 12);
        ctx.fillStyle = 'rgba(255, 209, 92, 0.94)';
        ctx.fill();
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.fillStyle = PAL.ink;
        ctx.font = '900 12px Nunito, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('🛠 DEBUG FLY ON — WASD/Arrows · G off', 24, 29);
        ctx.restore();
      }

      if (engine.levelComplete) {
        this.drawCompleteOverlay(ctx, engine);
      }

      ctx.restore();
    }

    drawBackground(ctx, theme, time) {
      const grad = ctx.createLinearGradient(0, 0, 0, W.VIEW_H);
      if (theme === 'twilight') {
        grad.addColorStop(0, '#1B1C2E');
        grad.addColorStop(0.55, '#2A2D48');
        grad.addColorStop(1, '#3B4263');
      } else if (theme === 'glacier') {
        grad.addColorStop(0, '#162436');
        grad.addColorStop(0.55, '#223A54');
        grad.addColorStop(1, '#2E5270');
      } else if (theme === 'aurora') {
        grad.addColorStop(0, '#142030');
        grad.addColorStop(0.5, '#1D3547');
        grad.addColorStop(1, '#2D3A5C');
      } else {
        grad.addColorStop(0, '#1A1C24');
        grad.addColorStop(0.6, '#262938');
        grad.addColorStop(1, '#31374B');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W.VIEW_W, W.VIEW_H);

      // Subtle aurora ribbon for aurora theme
      if (theme === 'aurora') {
        ctx.save();
        ctx.globalAlpha = 0.16;
        const ag = ctx.createLinearGradient(0, 40, W.VIEW_W, 200);
        ag.addColorStop(0, '#57D6A7');
        ag.addColorStop(0.5, '#6CC7F5');
        ag.addColorStop(1, '#A88CFF');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.moveTo(0, 120);
        for (let x = 0; x <= W.VIEW_W; x += 60) {
          ctx.lineTo(x, 110 + Math.sin(x * 0.008 + time * 0.7) * 32);
        }
        ctx.lineTo(W.VIEW_W, 210);
        ctx.lineTo(0, 210);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Twinkling stars
      for (const st of this.stars) {
        const a = 0.35 + 0.55 * Math.abs(Math.sin(time * 1.4 + st.twinkle));
        ctx.fillStyle = `rgba(255, 255, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Distant crisp mountain silhouettes (parallax)
      const px = -this.cam.x * 0.12;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.beginPath();
      ctx.moveTo(0, W.VIEW_H);
      for (let i = -1; i <= 5; i++) {
        const mx = i * 260 + (px % 260);
        ctx.lineTo(mx + 130, 310 + (i % 2) * 45);
        ctx.lineTo(mx + 260, W.VIEW_H);
      }
      ctx.closePath();
      ctx.fill();

      // Gentle snow
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      for (const f of this.snowflakes) {
        const y = (f.y + time * f.speed) % W.VIEW_H;
        const x = (f.x + Math.sin(time * 0.8 + f.drift) * 16 + W.VIEW_W) % W.VIEW_W;
        ctx.beginPath();
        ctx.arc(x, y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawWater(ctx, worldW, worldH, time) {
      const yBase = worldH - 28;
      ctx.save();
      ctx.fillStyle = PAL.waterDeep;
      ctx.fillRect(0, yBase, worldW, 80);

      ctx.fillStyle = PAL.waterTop;
      ctx.beginPath();
      ctx.moveTo(0, worldH + 40);
      for (let x = 0; x <= worldW; x += 28) {
        ctx.lineTo(x, yBase + Math.sin(x * 0.04 + time * 3.4) * 4);
      }
      ctx.lineTo(worldW, worldH + 40);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    drawPlatform(ctx, s) {
      ctx.save();
      // Color-Phased Co-op Platform (Dee = 0 Red, Doo = 1 Teal)
      if (s.owner !== undefined) {
        const isDee = s.owner === 0;
        const fill = isDee ? 'rgba(255, 59, 87, 0.34)' : 'rgba(79, 209, 197, 0.34)';
        const border = isDee ? '#FF3B57' : '#4FD1C5';
        roundRectPath(ctx, s.x, s.y, s.w, s.h, 10);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 4.5;
        ctx.stroke();
        ctx.strokeStyle = border;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        // Crisp owner label right on the platform
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 11px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isDee ? 'DEE ONLY' : 'DOO ONLY', s.x + s.w / 2, s.y + s.h / 2 + 0.5);
        ctx.restore();
        return;
      }

      const isIce = s.style === 'ice';
      const bodyFill = isIce ? '#9AD8FA' : '#4C5368';
      const capFill = isIce ? '#E8F8FF' : '#F2F6FA';

      roundRectPath(ctx, s.x, s.y, s.w, s.h, 10);
      ctx.fillStyle = bodyFill;
      ctx.fill();

      ctx.save();
      ctx.clip();
      // Top snow/ice cap
      const capH = Math.min(12, s.h * 0.55);
      ctx.fillStyle = capFill;
      ctx.fillRect(s.x, s.y, s.w, capH);

      // Diagonal ice shine streaks so players immediately spot slippery ice!
      if (isIce) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
        for (let sx = s.x + 12; sx < s.x + s.w; sx += 38) {
          ctx.beginPath();
          ctx.moveTo(sx, s.y);
          ctx.lineTo(sx + 12, s.y);
          ctx.lineTo(sx + 2, s.y + s.h);
          ctx.lineTo(sx - 10, s.y + s.h);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();

      roundRectPath(ctx, s.x, s.y, s.w, s.h, 10);
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }

    drawSlope(ctx, sl) {
      ctx.save();
      const isIce = sl.style === 'ice';
      const bodyFill = isIce ? '#9AD8FA' : '#4C5368';
      const capFill = isIce ? '#E8F8FF' : '#F2F6FA';

      const x0 = sl.x;
      const y0 = sl.dir === 'right' ? sl.y : sl.y + sl.h;
      const x1 = sl.x + sl.w;
      const y1 = sl.dir === 'right' ? sl.y + sl.h : sl.y;
      const bx = sl.dir === 'right' ? sl.x : sl.x + sl.w;
      const by = sl.y + sl.h;

      // Main ramp triangle
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(bx, by);
      ctx.closePath();
      ctx.fillStyle = bodyFill;
      ctx.fill();

      // Thick icy/snowy top edge along the slope surface
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = capFill;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      // Subtle glossy shine streaks on ice ramps
      if (isIce) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        for (let sx = sl.x + 18; sx < sl.x + sl.w; sx += 44) {
          ctx.beginPath();
          ctx.moveTo(sx, sl.y);
          ctx.lineTo(sx + 14, sl.y);
          ctx.lineTo(sx, sl.y + sl.h);
          ctx.lineTo(sx - 14, sl.y + sl.h);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();

      // Crisp black ink outline
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(bx, by);
      ctx.closePath();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }

    drawSeesaw(ctx, sw) {
      ctx.save();
      // Grounded fulcrum pedestal anchored flush onto sw.baseY
      const baseY = sw.baseY || sw.cy + 46;
      const baseHalfW = 24;
      ctx.fillStyle = '#585D6B';
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sw.cx - 10, sw.cy);
      ctx.lineTo(sw.cx + 10, sw.cy);
      ctx.lineTo(sw.cx + baseHalfW, baseY);
      ctx.lineTo(sw.cx - baseHalfW, baseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Footplate bolted onto the floor
      roundRectPath(ctx, sw.cx - baseHalfW - 6, baseY - 8, (baseHalfW + 6) * 2, 8, 4);
      ctx.fillStyle = '#3E4352';
      ctx.fill();
      ctx.stroke();

      // Rotating seesaw plank
      ctx.translate(sw.cx, sw.cy);
      ctx.rotate(sw.angle);
      roundRectPath(ctx, -sw.halfW, -sw.thickness / 2, sw.halfW * 2, sw.thickness, 8);
      ctx.fillStyle = '#F2C078';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // Catapult launch stripes + tiny upward chevrons on both ends
      ctx.fillStyle = '#FF5E7E';
      roundRectPath(ctx, -sw.halfW + 6, -sw.thickness / 2 + 2, 26, 6, 3);
      ctx.fill();
      roundRectPath(ctx, sw.halfW - 32, -sw.thickness / 2 + 2, 26, 6, 3);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.lineWidth = 2;
      [-sw.halfW + 19, sw.halfW - 19].forEach((ax) => {
        ctx.beginPath();
        ctx.moveTo(ax - 5, -sw.thickness / 2 - 5);
        ctx.lineTo(ax, -sw.thickness / 2 - 10);
        ctx.lineTo(ax + 5, -sw.thickness / 2 - 5);
        ctx.stroke();
      });

      // Center pivot bolt
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    drawPortal(ctx, pt, time) {
      ctx.save();
      const cx = pt.x + pt.w * 0.5;
      const cy = pt.y + pt.h * 0.5;
      const rx = Math.max(10, pt.w * 0.52);
      const ry = Math.max(10, pt.h * 0.52);
      const pulse = 1 + Math.sin(time * 6) * 0.06;

      ctx.translate(cx, cy);
      ctx.scale(pulse, pulse);

      // Outer luminous aura
      ctx.fillStyle = pt.color;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx + 7, ry + 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // White sticker border + ink + swirling portal core
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = PAL.stickerWhite;
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.fillStyle = '#151824';
      ctx.fill();
      ctx.strokeStyle = pt.color;
      ctx.lineWidth = 4.2;
      ctx.stroke();

      // Inner swirling ring
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.58, ry * 0.58, time * 2, 0, Math.PI * 2);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Subtle exit direction indicator dot/arrow
      const dirVec =
        pt.exitDir === 'right'
          ? [1, 0]
          : pt.exitDir === 'left'
          ? [-1, 0]
          : pt.exitDir === 'up'
          ? [0, -1]
          : [0, 1];
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(dirVec[0] * (rx + 9), dirVec[1] * (ry + 9), 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    drawCrumble(ctx, c, time) {
      ctx.save();
      if (c.state === 'gone') {
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 2;
        roundRectPath(ctx, c.x, c.y, c.w, c.h, 7);
        ctx.stroke();
        ctx.restore();
        return;
      }

      const jx = c.state === 'shaking' ? Math.sin(time * 55) * 3.5 : 0;
      const jy = c.state === 'shaking' ? Math.cos(time * 48) * 1.5 : 0;

      roundRectPath(ctx, c.x + jx, c.y + jy, c.w, c.h, 8);
      ctx.fillStyle = c.state === 'shaking' ? '#FFD1DC' : '#D5E3F0';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // Crack lines
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(c.x + jx + c.w * 0.35, c.y + jy + 2);
      ctx.lineTo(c.x + jx + c.w * 0.42, c.y + jy + c.h * 0.55);
      ctx.lineTo(c.x + jx + c.w * 0.32, c.y + jy + c.h - 2);
      ctx.moveTo(c.x + jx + c.w * 0.68, c.y + jy + 2);
      ctx.lineTo(c.x + jx + c.w * 0.62, c.y + jy + c.h - 3);
      ctx.stroke();
      ctx.restore();
    }

    drawBouncer(ctx, b) {
      ctx.save();
      const squash = b.anim * 5;
      // Base
      roundRectPath(ctx, b.x + 6, b.y + 8, b.w - 12, 8, 4);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Spring top pad
      roundRectPath(ctx, b.x, b.y - squash * 0.6, b.w, 11, 6);
      ctx.fillStyle = PAL.bounceTop;
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // Little white upward chevron
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(b.x + b.w / 2 - 6, b.y + 7 - squash * 0.6);
      ctx.lineTo(b.x + b.w / 2, b.y + 2 - squash * 0.6);
      ctx.lineTo(b.x + b.w / 2 + 6, b.y + 7 - squash * 0.6);
      ctx.stroke();
      ctx.restore();
    }

    drawHazard(ctx, h) {
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.rotate(h.spin);

      const spikes = 8;
      const outerR = h.r + 5;
      const innerR = h.r - 3;

      const starPath = () => {
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const ang = (i * Math.PI) / spikes;
          const rad = i % 2 === 0 ? outerR : innerR;
          const sx = Math.cos(ang) * rad;
          const sy = Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
      };

      // White sticker border
      starPath();
      ctx.strokeStyle = PAL.stickerWhite;
      ctx.lineWidth = 6;
      ctx.stroke();

      // Fill + black ink
      starPath();
      ctx.fillStyle = '#FF4D6A';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Angry/mischievous icy center
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 0, h.r * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = PAL.ink;
      ctx.beginPath();
      ctx.arc(-3.5, -1, 2, 0, Math.PI * 2);
      ctx.arc(3.5, -1, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    drawCheckpoint(ctx, cp, time) {
      ctx.save();
      // Pole
      ctx.strokeStyle = PAL.stickerWhite;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cp.x, cp.y);
      ctx.lineTo(cp.x, cp.y - 44);
      ctx.stroke();

      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cp.x, cp.y);
      ctx.lineTo(cp.x, cp.y - 44);
      ctx.stroke();

      // Heart flag
      if (cp.reached) {
        drawStickerHeart(ctx, cp.x + 12, cp.y - 38 + Math.sin(time * 4) * 2, 13, 0.12);
      } else {
        roundRectPath(ctx, cp.x, cp.y - 44, 24, 15, 4);
        ctx.fillStyle = '#6E7484';
        ctx.fill();
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
      ctx.restore();
    }

    drawButton(ctx, b) {
      const col = W.COLOR_MAP[b.color] || W.COLOR_MAP.coral;
      const pressOffset = b.pressAnim * 6;
      ctx.save();

      const capH = Math.max(4, 10 - pressOffset);
      roundRectPath(ctx, b.x + 4, b.y + (10 - capH), b.w - 8, capH + 4, 5);
      ctx.fillStyle = col.fill;
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      roundRectPath(ctx, b.x, b.y + 8, b.w, 7, 4);
      ctx.fillStyle = '#D5DBE5';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Timed button countdown bar!
      if (b.duration > 0 && b.timer > 0) {
        const ratio = clamp(b.timer / b.duration, 0, 1);
        roundRectPath(ctx, b.x, b.y - 11, b.w, 6, 3);
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fill();
        roundRectPath(ctx, b.x, b.y - 11, b.w * ratio, 6, 3);
        ctx.fillStyle = col.fill;
        ctx.fill();
      }
      ctx.restore();
    }

    drawGateOrBridge(ctx, g) {
      const col = W.COLOR_MAP[g.color] || W.COLOR_MAP.coral;
      ctx.save();
      if (g.kind === 'bridge') {
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = col.fill;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 2;
        roundRectPath(ctx, g.x + 2, g.y + 2, g.w - 4, g.h - 4, 6);
        ctx.stroke();
        ctx.restore();

        if (g.progress > 0.03) {
          const bw = g.w * g.progress;
          roundRectPath(ctx, g.x, g.y, bw, g.h, 8);
          ctx.fillStyle = col.fill;
          ctx.fill();
          ctx.strokeStyle = PAL.ink;
          ctx.lineWidth = 2.8;
          ctx.stroke();
        }
      } else {
        const shrink = g.progress * (g.openDir === 'up' || g.openDir === 'down' ? g.h : g.w);
        const h = Math.max(0, g.h - shrink);
        if (h > 3) {
          const gy = g.openDir === 'down' ? g.y + shrink : g.y;
          roundRectPath(ctx, g.x, gy, g.w, h, 8);
          ctx.fillStyle = col.fill;
          ctx.fill();
          ctx.strokeStyle = PAL.ink;
          ctx.lineWidth = 2.8;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    drawLiftTrack(ctx, l) {
      const col = W.COLOR_MAP[l.color] || W.COLOR_MAP.mint;
      ctx.save();
      ctx.setLineDash([6, 7]);
      ctx.strokeStyle = col.fill;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(l.x1 + l.w / 2, l.y1 + l.h / 2);
      ctx.lineTo(l.x2 + l.w / 2, l.y2 + l.h / 2);
      ctx.stroke();
      ctx.restore();
    }

    drawLift(ctx, l) {
      const col = W.COLOR_MAP[l.color] || W.COLOR_MAP.mint;
      ctx.save();
      roundRectPath(ctx, l.x, l.y, l.w, l.h, 9);
      ctx.fillStyle = col.fill;
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      ctx.stroke();
      ctx.restore();
    }

    drawCrate(ctx, c) {
      ctx.save();
      roundRectPath(ctx, c.x, c.y, c.w, c.h, 8);
      ctx.fillStyle = PAL.crateFill;
      ctx.fill();
      roundRectPath(ctx, c.x + 5, c.y + 5, c.w - 10, c.h - 10, 5);
      ctx.fillStyle = PAL.crateTrim;
      ctx.fill();
      roundRectPath(ctx, c.x, c.y, c.w, c.h, 8);
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      ctx.stroke();
      ctx.restore();
    }

    drawFishKey(ctx, k, time) {
      const cy = k.y + Math.sin(time * 4.2) * 5;
      ctx.save();
      ctx.translate(k.x, cy);

      ctx.fillStyle = 'rgba(255, 210, 76, 0.25)';
      ctx.beginPath();
      ctx.arc(0, 0, 22 + Math.sin(time * 5) * 2, 0, Math.PI * 2);
      ctx.fill();

      // White sticker outline + golden fish
      const fishDraw = (isBorder) => {
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        ctx.lineTo(-19, -8);
        ctx.lineTo(-19, 8);
        ctx.closePath();
        if (isBorder) ctx.stroke();
        else { ctx.fill(); ctx.stroke(); }

        ctx.beginPath();
        ctx.ellipse(2, 0, 13, 9, 0, 0, Math.PI * 2);
        if (isBorder) ctx.stroke();
        else { ctx.fill(); ctx.stroke(); }
      };

      ctx.strokeStyle = PAL.stickerWhite;
      ctx.lineWidth = 6.5;
      fishDraw(true);

      ctx.fillStyle = PAL.gold;
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.6;
      fishDraw(false);

      ctx.fillStyle = PAL.ink;
      ctx.beginPath();
      ctx.arc(8, -1, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawGoalIgloo(ctx, g, unlocked, time, complete) {
      ctx.save();
      const cx = g.x + g.w / 2;
      const bottomY = g.y + g.h;

      // White sticker halo on igloo
      ctx.beginPath();
      ctx.arc(cx, bottomY, g.w * 0.52, Math.PI, 0);
      ctx.lineTo(cx + g.w * 0.52, bottomY);
      ctx.lineTo(cx - g.w * 0.52, bottomY);
      ctx.closePath();
      ctx.fillStyle = unlocked ? '#FFFFFF' : '#9AA6B8';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 3.2;
      ctx.stroke();

      // Doorway
      const doorW = 36;
      const doorH = 40;
      ctx.beginPath();
      ctx.moveTo(cx - doorW / 2, bottomY);
      ctx.lineTo(cx - doorW / 2, bottomY - doorH * 0.55);
      ctx.arc(cx, bottomY - doorH * 0.55, doorW / 2, Math.PI, 0);
      ctx.lineTo(cx + doorW / 2, bottomY);
      ctx.closePath();
      ctx.fillStyle = unlocked ? '#FFE082' : '#505B6E';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      if (unlocked) {
        drawStickerHeart(ctx, cx, g.y - 10 + Math.sin(time * 3.8) * 3, complete ? 16 : 13, 0);
      } else {
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🔒🐟', cx, g.y - 8);
      }
      ctx.restore();
    }

    drawTossPreview(ctx, engine, p) {
      const isCrate = p.carrying.type === 'crate';
      const vel = engine.getTossVelocity(p, p.wantLob, isCrate);
      const startX = p.x + p.w / 2 + p.facing * 8;
      const startY = p.y - (isCrate ? P.CRATE_SIZE : P.PENGUIN_H) * 0.5;

      ctx.save();
      for (let step = 1; step <= 11; step++) {
        const t = step * 0.055;
        const px = startX + vel.vx * t;
        const py = startY + vel.vy * t + 0.5 * P.GRAVITY * t * t;
        const alpha = 1 - step / 13;
        ctx.fillStyle = p.wantLob ? `rgba(255, 77, 106, ${alpha})` : `rgba(255, 255, 255, ${alpha * 0.8})`;
        ctx.beginPath();
        ctx.arc(px, py, 3.6 - step * 0.16, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawTether(ctx, engine) {
      const p0 = engine.players[0];
      const p1 = engine.players[1];
      if (!p0 || !p1 || p0.carriedBy !== -1 || p1.carriedBy !== -1) return;

      const x0 = p0.x + p0.w * 0.5;
      const y0 = p0.y + p0.h * 0.62;
      const x1 = p1.x + p1.w * 0.5;
      const y1 = p1.y + p1.h * 0.62;

      const dist = Math.hypot(x1 - x0, y1 - y0);
      const maxLen = engine.tether.length;
      const slack = Math.max(0, maxLen - dist);
      const sag = Math.min(72, slack * 0.48);

      const mx = (x0 + x1) * 0.5;
      const my = (y0 + y1) * 0.5 + sag;

      const taut = engine.tether.taut || dist >= maxLen * 0.96;

      ctx.save();
      const ropePath = () => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(mx, my, x1, y1);
      };

      // Subtle white sticker glow behind rope
      ropePath();
      ctx.strokeStyle = taut ? 'rgba(255, 209, 92, 0.75)' : 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = taut ? 10 : 8.5;
      ctx.stroke();

      // Thick black ink outline
      ropePath();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 7.5;
      ctx.stroke();

      // Inner warm braided rope
      ropePath();
      ctx.strokeStyle = taut ? '#FF758F' : '#F4CF87';
      ctx.lineWidth = 3.8;
      ctx.stroke();

      // Braid notches
      ctx.setLineDash([4, 6]);
      ropePath();
      ctx.strokeStyle = taut ? '#FFE082' : '#C9964C';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.setLineDash([]);

      // Cute knot circles on each penguin's waist
      [
        [x0, y0],
        [x1, y1],
      ].forEach(([kx, ky]) => {
        ctx.fillStyle = taut ? '#FF758F' : '#F4CF87';
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(kx, ky, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      ctx.restore();
    }

    // =========================================================================
    // CHIBI STICKER PENGUIN (Matched to User's Reference Art!)
    // =========================================================================
    drawStickerPenguin(ctx, p, style, time) {
      ctx.save();
      const cx = p.x + p.w / 2;
      const bottomY = p.y + p.h;

      // Invulnerability blink after knockback
      if (p.invulnTimer > 0 && Math.floor(time * 18) % 2 === 0) {
        ctx.globalAlpha = 0.55;
      }

      const isLying = p.sliding || p.splatTimer > 0;

      // Anchored snow-brace ring at feet!
      if (p.anchored) {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 209, 92, 0.35)';
        ctx.strokeStyle = '#FFD15C';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, bottomY, 22, 6.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      ctx.translate(cx, bottomY);
      if (isLying) {
        if (p.slopeAngle) ctx.rotate(p.slopeAngle);
        ctx.scale(p.facing * p.scaleX, p.scaleY);
        this.drawLyingPenguinSprite(ctx, p, style, time);
      } else {
        const waddle = p.onGround && Math.abs(p.vx) > 12 ? Math.sin(p.waddlePhase) * 0.11 : 0;
        const airTilt = !p.onGround && p.carriedBy === -1 ? clamp(p.vx * 0.00045, -0.18, 0.18) : 0;
        ctx.rotate((p.slopeAngle ? p.slopeAngle * 0.45 : 0) + waddle + airTilt);
        const anchorSquishX = p.anchored ? 1.14 : 1;
        const anchorSquishY = p.anchored ? 0.88 : 1;
        ctx.scale(p.scaleX * anchorSquishX, p.scaleY * anchorSquishY);
        this.drawStandingPenguinSprite(ctx, p, style, time);
      }

      ctx.restore();

      // Tiny flap stamina bar beneath feet ONLY while flapping!
      if (p.flapping && p.flapTimer > 0) {
        const ratio = clamp(p.flapTimer / P.FLAP_MAX_TIME, 0, 1);
        ctx.save();
        roundRectPath(ctx, cx - 15, bottomY + 5, 30, 5, 2.5);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fill();
        roundRectPath(ctx, cx - 15, bottomY + 5, 30 * ratio, 5, 2.5);
        ctx.fillStyle = '#9AD8FA';
        ctx.fill();
        ctx.restore();
      }

      // Sticker Hearts / Emotes / Crisp Pill Tag
      ctx.save();
      if (p.emote === '❤️' && p.emoteTimer > 0) {
        const by = p.y - 16 + Math.sin(time * 6) * 2;
        drawStickerHeart(ctx, cx - 10, by - 4, 11, -0.25);
        drawStickerHeart(ctx, cx + 6, by - 10, 7.5, 0.2);
        drawStickerHeart(ctx, cx + 2, by + 3, 6, -0.1);
      } else if (p.emote && p.emoteTimer > 0) {
        const by = p.y - 22;
        roundRectPath(ctx, cx - 15, by - 13, 30, 22, 9);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.font = '13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.emote, cx, by - 1);
      } else if (p.carriedBy === -1) {
        const tagY = p.y - 14;
        const badgeText = p.anchored ? '⚓' : style.label;
        roundRectPath(ctx, cx - 14, tagY - 7, 28, 14, 7);
        ctx.fillStyle = p.anchored ? '#FFD15C' : style.badgeColor;
        ctx.fill();
        ctx.strokeStyle = PAL.stickerWhite;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = p.anchored ? PAL.ink : '#FFFFFF';
        ctx.font = '900 9px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, cx, tagY + 0.5);
      }
      ctx.restore();
    }

    // Exact lying-down chibi sticker pose from the user's reference art!
    drawLyingPenguinSprite(ctx, p, style, time) {
      const drawSilhouette = () => {
        // Back webbed peach foot sticking out behind (-x)
        ctx.beginPath();
        ctx.moveTo(-21, -5);
        ctx.lineTo(-31, -8);
        ctx.lineTo(-29, -4);
        ctx.lineTo(-32, -1);
        ctx.lineTo(-21, -1);
        ctx.closePath();
        ctx.stroke();

        // Plump rear body hump
        ctx.beginPath();
        ctx.ellipse(-9, -9, 15, 10.5, -0.08, Math.PI, 0);
        ctx.lineTo(6, -1);
        ctx.lineTo(-23, -1);
        ctx.closePath();
        ctx.stroke();

        // Big wide dome head in front (+x)
        ctx.beginPath();
        ctx.ellipse(6, -12, 16, 14, 0, Math.PI, 0);
        ctx.quadraticCurveTo(22, -1, 18, -1);
        ctx.lineTo(-10, -1);
        ctx.quadraticCurveTo(-12, -1, -10, -12);
        ctx.closePath();
        ctx.stroke();

        // Side splayed flipper
        ctx.beginPath();
        ctx.ellipse(-8, -3, 7, 3.2, -0.1, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(22, -3, 6.5, 3, 0.1, 0, Math.PI * 2);
        ctx.stroke();
      };

      // 1. Thick White Die-Cut Sticker Border!
      ctx.strokeStyle = PAL.stickerWhite;
      ctx.lineWidth = 7.5;
      drawSilhouette();

      // 2. Back Webbed Foot (Peach)
      ctx.fillStyle = PAL.feet;
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-21, -6);
      ctx.lineTo(-31, -8);
      ctx.lineTo(-28.5, -4.5);
      ctx.lineTo(-31.5, -1.5);
      ctx.lineTo(-21, -1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 3. Plump Back Hump
      ctx.fillStyle = style.body;
      ctx.beginPath();
      ctx.ellipse(-9, -9, 15, 10.5, -0.08, Math.PI, 0);
      ctx.lineTo(6, -1);
      ctx.lineTo(-23, -1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 4. Big Chubby Dome Head
      ctx.beginPath();
      ctx.ellipse(6, -12, 16, 14, 0, Math.PI, 0);
      ctx.quadraticCurveTo(22, -1, 18, -1);
      ctx.lineTo(-9, -1);
      ctx.quadraticCurveTo(-11, -1, -10, -12);
      ctx.closePath();
      ctx.fillStyle = style.body;
      ctx.fill();
      ctx.stroke();

      // 5. Pure White M-Shaped Face Mask (exact heart/double-arch shape!)
      ctx.fillStyle = style.face;
      ctx.beginPath();
      ctx.moveTo(6, -11); // Center V-dip between eyes
      ctx.bezierCurveTo(2, -21, -8, -18, -7, -6);
      ctx.quadraticCurveTo(-7, -1, -2, -1);
      ctx.lineTo(15, -1);
      ctx.quadraticCurveTo(20, -1, 19, -6);
      ctx.bezierCurveTo(20, -18, 10, -21, 6, -11);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // 6. Splayed Side Flippers
      ctx.fillStyle = style.body;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(-8, -3, 6.5, 3, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(21, -3, 6, 2.8, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 7. Big Low Glossy Eyes!
      this.drawChibiEyesAndBeak(ctx, 6, -6.5, p, time);
    }

    // Standing / Walking / Jumping Chibi Sticker Penguin
    // Distinct plump body + distinct round chibi head (matching the crouching sticker proportions!)
    drawStandingPenguinSprite(ctx, p, style, time) {
      const footKick =
        p.carriedBy !== -1
          ? Math.sin(p.waddlePhase) * 3
          : p.onGround
          ? Math.sin(p.waddlePhase) * 2.6
          : 2.2;

      const flipAngle = p.carrying
        ? -2.25
        : p.flapping
        ? -1.25 + Math.sin(time * 42) * 0.75
        : p.tossedTimer > 0
        ? -1.45 + Math.sin(time * 28) * 0.4
        : !p.onGround
        ? -0.95
        : Math.sin(p.waddlePhase) * 0.22;

      const headBob = p.onGround && Math.abs(p.vx) > 12 ? Math.abs(Math.sin(p.waddlePhase)) * 1.4 : 0;
      const fx = p.facing * 2.2;

      const drawFeet = (isHalo) => {
        [-8, 8].forEach((footX, idx) => {
          const fk = idx === 0 ? Math.max(0, footKick) : Math.max(0, -footKick);
          const fy = -3.2 + fk;
          // Cute 3-toed webbed peach foot
          ctx.beginPath();
          ctx.ellipse(footX, fy, 6.2, 3.6, idx === 0 ? -0.12 : 0.12, 0, Math.PI * 2);
          if (isHalo) ctx.stroke();
          else {
            ctx.fillStyle = PAL.feet;
            ctx.fill();
            ctx.stroke();
          }
        });
      };

      const drawFlippers = (isHalo) => {
        [-1, 1].forEach((side) => {
          ctx.save();
          ctx.translate(side * 13.5, -17);
          ctx.rotate(side * flipAngle);
          ctx.beginPath();
          ctx.ellipse(side * 3.2, 4.5, 4.6, 8.5, side * -0.25, 0, Math.PI * 2);
          if (isHalo) ctx.stroke();
          else {
            ctx.fillStyle = style.body;
            ctx.fill();
            ctx.stroke();
          }
          ctx.restore();
        });
      };

      const drawTorsoPath = () => {
        // Distinct plump pear-shaped lower penguin body
        ctx.beginPath();
        ctx.moveTo(-14.5, -11);
        ctx.bezierCurveTo(-15.5, -24, 15.5, -24, 14.5, -11);
        ctx.quadraticCurveTo(14.5, -2.5, 0, -2.5);
        ctx.quadraticCurveTo(-14.5, -2.5, -14.5, -11);
        ctx.closePath();
      };

      const drawHeadPath = () => {
        // Distinct big round chibi head sitting on top of the body
        const hy = -30.5 - headBob;
        ctx.beginPath();
        ctx.ellipse(0, hy, 16.5, 13.8, 0, 0, Math.PI * 2);
        ctx.closePath();
      };

      // 1. Thick White Die-Cut Sticker Border around ENTIRE silhouette (feet + flippers + body + head)
      ctx.strokeStyle = PAL.stickerWhite;
      ctx.lineWidth = 8.5;
      drawFeet(true);
      drawFlippers(true);
      drawTorsoPath();
      ctx.stroke();
      drawHeadPath();
      ctx.stroke();

      // 2. Crisp Black Ink Feet
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.6;
      drawFeet(false);

      // 3. Crisp Black Ink Flippers (behind torso/head slightly)
      drawFlippers(false);

      // 4. Distinct Plump Penguin Body (Torso) + White Round Tummy
      drawTorsoPath();
      ctx.fillStyle = style.body;
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // Soft white round penguin belly on the torso
      ctx.fillStyle = style.face;
      ctx.beginPath();
      ctx.ellipse(fx * 0.7, -11.5, 9.2, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2;
      ctx.stroke();

      // 5. Distinct Big Round Chibi Head sitting cleanly above the torso!
      const hy = -30.5 - headBob;
      drawHeadPath();
      ctx.fillStyle = style.body;
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // 6. Pure White M-Shaped Face Mask INSIDE the head (matching the crouch sticker!)
      ctx.fillStyle = style.face;
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(fx, hy - 2.5); // Center V-dip between the two arches
      ctx.bezierCurveTo(fx - 3.5, hy - 12.5, fx - 14.5, hy - 10, fx - 13.5, hy + 4.5);
      ctx.quadraticCurveTo(fx - 13, hy + 12.5, fx, hy + 12.5);
      ctx.quadraticCurveTo(fx + 13, hy + 12.5, fx + 13.5, hy + 4.5);
      ctx.bezierCurveTo(fx + 14.5, hy - 10, fx + 3.5, hy - 12.5, fx, hy - 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 7. Big Low Glossy Eyes & Tiny Peach Beak on the head!
      this.drawChibiEyesAndBeak(ctx, fx, hy + 4.2, p, time);
    }

    drawChibiEyesAndBeak(ctx, fx, eyeY, p) {
      const happy = p.inGoal || p.carrying || p.emote === '❤️';
      const dizzy = p.stunTimer > 0 || p.splatTimer > 0;

      ctx.strokeStyle = PAL.ink;
      ctx.fillStyle = PAL.ink;
      ctx.lineWidth = 2.4;

      if (dizzy) {
        // Cute > < bonked eyes!
        [-6.8, 6.8].forEach((ex, idx) => {
          ctx.beginPath();
          if (idx === 0) {
            ctx.moveTo(fx + ex - 3, eyeY - 3);
            ctx.lineTo(fx + ex + 2, eyeY);
            ctx.lineTo(fx + ex - 3, eyeY + 3);
          } else {
            ctx.moveTo(fx + ex + 3, eyeY - 3);
            ctx.lineTo(fx + ex - 2, eyeY);
            ctx.lineTo(fx + ex + 3, eyeY + 3);
          }
          ctx.stroke();
        });
      } else if (happy) {
        [-6.8, 6.8].forEach((ex) => {
          ctx.beginPath();
          ctx.arc(fx + ex, eyeY + 1, 3.5, Math.PI * 1.1, Math.PI * 1.9);
          ctx.stroke();
        });
      } else if (p.isBlinking) {
        [-6.8, 6.8].forEach((ex) => {
          ctx.beginPath();
          ctx.moveTo(fx + ex - 3.2, eyeY);
          ctx.lineTo(fx + ex + 3.2, eyeY);
          ctx.stroke();
        });
      } else {
        // Big glossy chibi eyes with bright white specular dot (exact reference art match!)
        [-6.8, 6.8].forEach((ex) => {
          ctx.fillStyle = PAL.ink;
          ctx.beginPath();
          ctx.arc(fx + ex, eyeY, 4.1, 0, Math.PI * 2);
          ctx.fill();

          // Glossy white highlight
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(fx + ex - 1.3, eyeY - 1.4, 1.55, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Soft rounded peach/apricot beak sitting low between eyes
      ctx.fillStyle = PAL.beak;
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      if (p.tossedTimer > 0) {
        ctx.ellipse(fx, eyeY + 2.5, 3.2, 3.5, 0, 0, Math.PI * 2);
      } else {
        ctx.moveTo(fx - 3.8, eyeY + 3.2);
        ctx.quadraticCurveTo(fx, eyeY - 2.2, fx + 3.8, eyeY + 3.2);
        ctx.quadraticCurveTo(fx, eyeY + 4.8, fx - 3.8, eyeY + 3.2);
      }
      ctx.fill();
      ctx.stroke();
    }

    drawPartnerIndicator(ctx, engine, partnerId) {
      const partner = engine.players[partnerId];
      if (!partner) return;
      const sx = (partner.x + partner.w * 0.5 - this.cam.x) * this.cam.zoom;
      const sy = (partner.y + partner.h * 0.5 - this.cam.y) * this.cam.zoom;
      const margin = 28;
      if (sx >= 16 && sx <= W.VIEW_W - 16 && sy >= 16 && sy <= W.VIEW_H - 16) return;

      const style = W.PENGUINS[partnerId];
      const ix = clamp(sx, margin, W.VIEW_W - margin);
      const iy = clamp(sy, margin, W.VIEW_H - margin);
      const angle = Math.atan2(sy - iy, sx - ix);

      ctx.save();
      ctx.translate(ix, iy);

      // Directional pointer triangle
      ctx.save();
      ctx.rotate(angle);
      ctx.fillStyle = style.badgeColor;
      ctx.strokeStyle = PAL.stickerWhite;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(22, 0);
      ctx.lineTo(11, -7);
      ctx.lineTo(11, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Cute partner pill badge
      roundRectPath(ctx, -18, -11, 36, 22, 11);
      ctx.fillStyle = style.badgeColor;
      ctx.fill();
      ctx.strokeStyle = PAL.stickerWhite;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 10px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(style.label, 0, 0.5);
      ctx.restore();
    }

    drawAltitudeBar(ctx, engine) {
      const bx = W.VIEW_W - 22;
      const by = 60;
      const bh = W.VIEW_H - 120;
      ctx.save();
      roundRectPath(ctx, bx - 4, by, 8, bh, 4);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Goal dot at top
      const goalRatio = clamp(engine.goal.y / engine.worldH, 0, 1);
      ctx.fillStyle = PAL.gold;
      ctx.beginPath();
      ctx.arc(bx, by + goalRatio * bh, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Player dots
      engine.players.forEach((p, idx) => {
        const r = clamp(p.y / engine.worldH, 0, 1);
        ctx.fillStyle = W.PENGUINS[idx].badgeColor;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(bx, by + r * bh, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      ctx.restore();
    }

    drawCompleteOverlay(ctx, engine) {
      const alpha = Math.min(1, engine.completeTimer * 2.5);
      ctx.save();
      ctx.globalAlpha = alpha;
      const bw = 390;
      const bh = 122;
      const bx = (W.VIEW_W - bw) / 2;
      const by = 110;

      roundRectPath(ctx, bx, by, bw, bh, 22);
      ctx.fillStyle = 'rgba(24, 26, 36, 0.94)';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 26px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Summit Reached! 🐧❤️🐧', W.VIEW_W / 2, by + 46);

      ctx.fillStyle = '#B8C4D8';
      ctx.font = '700 14px Nunito, sans-serif';
      const isLast = engine.levelIndex === W.LEVELS.length - 1;
      ctx.fillText(
        `Slips: ${engine.falls} · ${isLast ? `You conquered all ${W.LEVELS.length} levels!` : 'Next level coming up...'}`,
        W.VIEW_W / 2,
        by + 84
      );
      ctx.restore();
    }
  }

  W.GameRenderer = GameRenderer;
})(window.Waddle);
