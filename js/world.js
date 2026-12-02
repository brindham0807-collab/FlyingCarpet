(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  const MAX_PARTICLES = 180;

  const THEME_PALETTES = {
    meadow: {
      sky: ['#0b1640', '#1d3c88', '#487ad6', '#b8dcff'],
      mountainBack: 'rgba(32, 54, 118, 0.45)',
      mountainFront: 'rgba(22, 38, 92, 0.65)',
      islandGrass: '#5ad197',
      islandRock: '#434d7d'
    },
    bridges: {
      sky: ['#0d1846', '#1f4190', '#5889df', '#bfdfff'],
      mountainBack: 'rgba(34, 52, 114, 0.48)',
      mountainFront: 'rgba(24, 38, 88, 0.68)',
      islandGrass: '#77c2dc',
      islandRock: '#4a5382'
    },
    caverns: {
      sky: ['#07081c', '#14113d', '#241a5e', '#3a247a'],
      mountainBack: 'rgba(28, 18, 70, 0.65)',
      mountainFront: 'rgba(18, 12, 48, 0.8)',
      islandGrass: '#58c7e8',
      islandRock: '#2c2454'
    },
    storm: {
      sky: ['#080b1c', '#151c3d', '#282f5c', '#414773'],
      mountainBack: 'rgba(18, 22, 48, 0.65)',
      mountainFront: 'rgba(12, 16, 36, 0.82)',
      islandGrass: '#7a75b5',
      islandRock: '#292e4a'
    },
    palace: {
      sky: ['#1b114d', '#3e2985', '#8252ad', '#f4bd76'],
      mountainBack: 'rgba(64, 42, 118, 0.45)',
      mountainFront: 'rgba(44, 28, 88, 0.62)',
      islandGrass: '#ffe078',
      islandRock: '#6e73ab'
    }
  };

  FC.World = {
    viewWidth: 1280,
    viewHeight: 720,
    worldWidth: 1280,
    worldHeight: 720,
    theme: 'meadow',
    cameraX: 0,
    cameraY: 0,
    time: 0,
    clouds: [],
    distantIslands: [],
    skyStars: [],
    skyBreezes: [],
    ambientMotes: [],
    rainDrops: [],
    particles: [],
    lastCollisionInfo: 'None',

    init(viewWidth, viewHeight) {
      this.resize(viewWidth, viewHeight);
      this.seedScenery();
    },

    resize(viewWidth, viewHeight) {
      this.viewWidth = viewWidth;
      this.viewHeight = viewHeight;
      if (this.worldWidth < viewWidth) {
        this.worldWidth = viewWidth;
      }
      this.worldHeight = viewHeight;
      this.updateCamera(null);
    },

    loadLevel(levelData) {
      this.theme = levelData.theme || 'meadow';
      this.worldWidth = Math.max(this.viewWidth, levelData.worldWidth || this.viewWidth);
      this.worldHeight = levelData.worldHeight || FC.GAME_INFO.virtualHeight;
      this.cameraX = 0;
      this.cameraY = 0;
      this.particles = [];
      this.lastCollisionInfo = 'None';
    },

    seedScenery() {
      this.clouds = [
        { x: 90, y: 125, scale: 1.25, speed: 13, alpha: 0.72 },
        { x: 410, y: 82, scale: 0.92, speed: 9.5, alpha: 0.58 },
        { x: 780, y: 168, scale: 1.38, speed: 16, alpha: 0.76 },
        { x: 1150, y: 98, scale: 1.0, speed: 11.5, alpha: 0.64 },
        { x: 1490, y: 215, scale: 1.18, speed: 14.5, alpha: 0.68 }
      ];

      // Flank islands with gentle continuous drift so center showcase stays clean
      this.distantIslands = [
        { x: 160, y: 495, w: 185, h: 54, speed: 5.5, bobOffset: 0.4, hasTower: false },
        { x: 1080, y: 470, w: 205, h: 60, speed: 4.5, bobOffset: 2.1, hasTower: true },
        { x: 1520, y: 530, w: 160, h: 46, speed: 6.0, bobOffset: 3.7, hasTower: false }
      ];

      this.skyStars = [];
      for (let i = 0; i < 48; i++) {
        this.skyStars.push({
          x: Math.random() * 1600,
          y: Math.random() * 340,
          r: 0.8 + Math.random() * 1.6,
          phase: Math.random() * Math.PI * 2,
          speed: 1.5 + Math.random() * 2.5
        });
      }

      this.ambientMotes = [];
      for (let i = 0; i < 44; i++) {
        this.ambientMotes.push({
          x: Math.random() * 1600,
          y: Math.random() * 720,
          radius: 1.3 + Math.random() * 2.4,
          speedY: -10 - Math.random() * 16,
          speedX: 4 + Math.random() * 8,
          drift: 0.6 + Math.random() * 1.2,
          phase: Math.random() * Math.PI * 2,
          color: i % 3 === 0 ? '#ffd86b' : i % 3 === 1 ? '#8be9fd' : '#e0b3ff'
        });
      }

      this.rainDrops = [];
      for (let i = 0; i < 55; i++) {
        this.rainDrops.push({
          x: Math.random() * 1600,
          y: Math.random() * 720,
          len: 12 + Math.random() * 14,
          speed: 440 + Math.random() * 180
        });
      }

      // Sparse physics-advected fluid wind streamlines across the entire screen
      this.skyBreezes = [];
      for (let i = 0; i < 14; i++) {
        this.skyBreezes.push({
          screenX: Math.random() * 1400,
          y: 55 + Math.random() * 610,
          vx: 45,
          vy: 0,
          trail: [],
          sampleTimer: 0,
          life: Math.random() * 3.5,
          maxLife: 2.8 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.24 + Math.random() * 0.16,
          inZone: false,
          warning: false
        });
      }
    },

    spawnParticle(x, y, vx, vy, radius, life, color) {
      if (this.particles.length >= MAX_PARTICLES) {
        this.particles.shift();
      }
      this.particles.push({ x, y, vx, vy, radius, life, maxLife: life, color });
    },

    spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 45 + Math.random() * 110;
        this.spawnParticle(
          x,
          y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          2.2 + Math.random() * 2.5,
          0.35 + Math.random() * 0.3,
          color
        );
      }
    },

    updateCamera(target) {
      if (!target || this.worldWidth <= this.viewWidth) {
        this.cameraX = 0;
        this.cameraY = 0;
        return;
      }
      const desiredX = target.x + target.width * 0.5 - this.viewWidth * 0.35;
      this.cameraX = Math.max(0, Math.min(this.worldWidth - this.viewWidth, desiredX));
      this.cameraY = 0;
    },

    updateBackground(dt, isGameplayPaused) {
      if (isGameplayPaused) return;

      this.time += dt;

      // Seamless continuous drift (modulo happens purely in render so coordinates never jump)
      for (let i = 0; i < this.clouds.length; i++) {
        this.clouds[i].x += this.clouds[i].speed * dt;
      }

      for (let i = 0; i < this.distantIslands.length; i++) {
        this.distantIslands[i].x += this.distantIslands[i].speed * dt;
      }

      for (let i = 0; i < this.ambientMotes.length; i++) {
        const m = this.ambientMotes[i];
        m.y += m.speedY * dt;
        m.x += (m.speedX + Math.sin(this.time * m.drift + m.phase) * 12) * dt;
        if (m.y < -12) {
          m.y = this.viewHeight + 12;
        }
      }

      const hasObst = Boolean(FC.Obstacles && FC.Game && FC.Game.state === FC.STATES.PLAYING);
      for (let i = 0; i < this.skyBreezes.length; i++) {
        const b = this.skyBreezes[i];
        b.life -= dt;

        const worldX = this.cameraX + b.screenX;
        const field = hasObst
          ? FC.Obstacles.getWindAt(worldX, b.y)
          : { vx: 52, vy: -4, inZone: false, warning: false };

        b.inZone = field.inZone;
        b.warning = field.warning;

        const targetVx = field.vx + Math.cos(this.time * 1.1 + b.phase) * 14;
        const targetVy = field.vy + Math.sin(this.time * 1.5 + b.phase) * 12;
        const blend = Math.min(1, dt * 4.2);
        b.vx += (targetVx - b.vx) * blend;
        b.vy += (targetVy - b.vy) * blend;

        b.screenX += b.vx * 0.85 * dt;
        b.y += b.vy * 0.85 * dt;

        b.sampleTimer += dt;
        if (b.sampleTimer >= 0.032) {
          b.sampleTimer = 0;
          b.trail.push({ x: b.screenX, y: b.y });
          if (b.trail.length > 10) {
            b.trail.shift();
          }
        }

        if (
          b.life <= 0 ||
          b.screenX < -80 ||
          b.screenX > this.viewWidth + 80 ||
          b.y < -40 ||
          b.y > this.viewHeight + 40
        ) {
          b.screenX = Math.random() * this.viewWidth;
          b.y = 55 + Math.random() * (this.viewHeight - 110);
          const initField = hasObst
            ? FC.Obstacles.getWindAt(this.cameraX + b.screenX, b.y)
            : { vx: 52, vy: -4, inZone: false, warning: false };
          b.vx = initField.vx;
          b.vy = initField.vy;
          b.trail = [{ x: b.screenX, y: b.y }];
          b.life = 2.6 + Math.random() * 2.2;
          b.maxLife = b.life;
          b.sampleTimer = 0;
        }
      }

      if (this.theme === 'storm') {
        for (let i = 0; i < this.rainDrops.length; i++) {
          const r = this.rainDrops[i];
          r.y += r.speed * dt;
          r.x -= 95 * dt;
          if (r.y > this.viewHeight + 20) {
            r.y = -20;
            r.x = Math.random() * (this.viewWidth + 200);
          }
        }
      }

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        if (FC.Obstacles && FC.Game && FC.Game.state === FC.STATES.PLAYING) {
          const pw = FC.Obstacles.getWindAt(p.x, p.y);
          p.vx += pw.vx * 0.38 * dt;
          p.vy += pw.vy * 0.38 * dt;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
        }
      }
    },

    wrapCoord(val, span, offset) {
      return ((((val % span) + span) % span) - offset);
    },

    renderBackground(ctx, showPalace) {
      const w = this.viewWidth;
      const h = this.viewHeight;
      const pal = THEME_PALETTES[this.theme] || THEME_PALETTES.meadow;

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, pal.sky[0]);
      sky.addColorStop(0.38, pal.sky[1]);
      sky.addColorStop(0.75, pal.sky[2]);
      sky.addColorStop(1, pal.sky[3]);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Twinkling upper-sky stars
      if (this.theme !== 'caverns') {
        for (let i = 0; i < this.skyStars.length; i++) {
          const st = this.skyStars[i];
          const sx = this.wrapCoord(st.x - this.cameraX * 0.03, w, 0);
          const alpha = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(this.time * st.speed + st.phase));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = '#fff9e0';
          ctx.beginPath();
          ctx.arc(sx, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // Distant storm flash
      if (this.theme === 'storm' && Math.sin(this.time * 2.1) > 0.96) {
        ctx.fillStyle = 'rgba(220, 235, 255, 0.16)';
        ctx.fillRect(0, 0, w, h);
      }

      // Volumetric sun & celestial light rays
      if (this.theme !== 'caverns') {
        const sunX = w * 0.81 - this.cameraX * 0.04;
        const sunY = h * 0.24;
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 270);
        sunGlow.addColorStop(0, this.theme === 'storm' ? 'rgba(180, 195, 255, 0.5)' : 'rgba(255, 248, 204, 0.92)');
        sunGlow.addColorStop(0.28, this.theme === 'palace' ? 'rgba(255, 208, 105, 0.5)' : 'rgba(255, 221, 130, 0.32)');
        sunGlow.addColorStop(1, 'rgba(255, 221, 130, 0)');
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 270, 0, Math.PI * 2);
        ctx.fill();

        // Subtle sweeping god-rays
        ctx.save();
        ctx.translate(sunX, sunY);
        ctx.rotate(Math.sin(this.time * 0.25) * 0.06);
        for (let r = 0; r < 3; r++) {
          ctx.fillStyle = 'rgba(255, 242, 185, 0.045)';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          const a = 2.1 + r * 0.42;
          ctx.lineTo(Math.cos(a) * 650, Math.sin(a) * 650);
          ctx.lineTo(Math.cos(a + 0.16) * 650, Math.sin(a + 0.16) * 650);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else {
        this.drawCavernBackdrop(ctx, w, h);
      }

      // Dual parallax mountain ranges
      this.drawMountainLayer(ctx, w, h, pal.mountainBack, 0.08, 0.56, 0.14);
      this.drawMountainLayer(ctx, w, h, pal.mountainFront, 0.15, 0.66, 0.09);

      // Distant floating sky palace silhouette (Menu & Sky Palace)
      if (showPalace || this.theme === 'palace') {
        const px = this.theme === 'palace' ? w * 0.78 - this.cameraX * 0.07 : w * 0.81;
        this.drawDistantPalace(ctx, px, h * 0.34 + Math.sin(this.time * 1.1) * 5.5);
      }

      // Distant floating islands (Menu & Victory showcase only so gameplay remains crisp and unobstructed)
      if (this.theme !== 'caverns' && showPalace) {
        const islandSpan = w + 460;
        for (let i = 0; i < this.distantIslands.length; i++) {
          const isl = this.distantIslands[i];
          const drawX = this.wrapCoord(isl.x - this.cameraX * 0.22, islandSpan, 230);
          const drawY = isl.y + Math.sin(this.time * 1.15 + isl.bobOffset) * 5;
          ctx.save();
          ctx.globalAlpha = 0.55;
          this.drawFloatingIsland(ctx, drawX, drawY, isl.w, isl.h, isl.hasTower, pal);
          ctx.restore();
        }
      }

      if (this.theme !== 'caverns') {
        // Layered soft clouds (seamless continuous drift)
        const cloudSpan = w + 420;
        for (let i = 0; i < this.clouds.length; i++) {
          const c = this.clouds[i];
          const cx = this.wrapCoord(c.x - this.cameraX * 0.35, cloudSpan, 210);
          this.drawCloud(ctx, cx, c.y, c.scale, this.theme === 'storm' ? 0.34 : c.alpha, this.theme === 'storm' ? '#58628f' : '#ffffff');
        }
      }

      // Physics-advected tapered aerodynamic wind streamlines
      if (this.theme !== 'caverns') {
        const isWindyTheme = this.theme === 'bridges' || this.theme === 'storm';
        for (let i = 0; i < this.skyBreezes.length; i++) {
          const b = this.skyBreezes[i];
          if (b.trail.length < 3) continue;
          const lifeRatio = Math.max(0, Math.min(1, b.life / b.maxLife));
          const fade = Math.sin(lifeRatio * Math.PI);
          const speed = Math.hypot(b.vx, b.vy);
          if (speed < 12) continue;

          const baseAlpha = b.inZone ? (b.warning ? 0.42 : 0.48) : (isWindyTheme ? 0.28 : 0.16);
          const halfW = b.inZone ? 2.4 : 1.5;
          const color = b.warning ? '#ffe28a' : this.theme === 'palace' ? '#ffeab5' : '#d6f5ff';
          this.drawTrailRibbon(ctx, b.trail, halfW, color, baseAlpha * fade);

          // Occasional subtle leaf fluttering along real wind vector
          if (isWindyTheme && i % 3 === 0) {
            const tip = b.trail[b.trail.length - 1];
            ctx.save();
            ctx.translate(tip.x, tip.y);
            ctx.rotate(Math.atan2(b.vy, b.vx) + Math.sin(this.time * 4 + b.phase) * 0.4);
            ctx.globalAlpha = Math.min(0.65, baseAlpha * fade * 1.4);
            ctx.fillStyle = this.theme === 'storm' ? '#b8a8ff' : '#8ae6ab';
            ctx.beginPath();
            ctx.ellipse(0, 0, 4.2, 1.8, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // Horizon atmospheric mist for depth
      const mist = ctx.createLinearGradient(0, h * 0.72, 0, h);
      mist.addColorStop(0, 'rgba(180, 215, 255, 0)');
      mist.addColorStop(1, this.theme === 'caverns' || this.theme === 'storm' ? 'rgba(12, 16, 44, 0.32)' : 'rgba(210, 236, 255, 0.25)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, h * 0.72, w, h * 0.28);

      // Storm rain particles
      if (this.theme === 'storm') {
        ctx.strokeStyle = 'rgba(180, 210, 255, 0.38)';
        ctx.lineWidth = 1.4;
        for (let i = 0; i < this.rainDrops.length; i++) {
          const r = this.rainDrops[i];
          const rx = this.wrapCoord(r.x, w, 0);
          ctx.beginPath();
          ctx.moveTo(rx, r.y);
          ctx.lineTo(rx - 4, r.y + r.len);
          ctx.stroke();
        }
      }

      // Ambient magical particles (seamless wrapping)
      for (let i = 0; i < this.ambientMotes.length; i++) {
        const m = this.ambientMotes[i];
        const mx = this.wrapCoord(m.x - this.cameraX * 0.28, w, 0);
        const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(this.time * 2.6 + m.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(mx, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },

    drawTrailRibbon(ctx, pts, maxHalfW, color, alpha) {
      if (!pts || pts.length < 3 || alpha <= 0.01) return;
      const n = pts.length;
      const topPts = [];
      const botPts = [];

      for (let i = 0; i < n; i++) {
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(n - 1, i + 1)];
        const tx = next.x - prev.x;
        const ty = next.y - prev.y;
        const len = Math.hypot(tx, ty) || 1;
        const nx = -ty / len;
        const ny = tx / len;

        const u = i / (n - 1);
        const halfW = Math.sin(u * Math.PI) * maxHalfW;
        topPts.push({ x: pts[i].x + nx * halfW, y: pts[i].y + ny * halfW });
        botPts.push({ x: pts[i].x - nx * halfW, y: pts[i].y - ny * halfW });
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < n; i++) {
        ctx.lineTo(topPts[i].x, topPts[i].y);
      }
      for (let i = n - 1; i >= 0; i--) {
        ctx.lineTo(botPts[i].x, botPts[i].y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },

    drawCavernBackdrop(ctx, w, h) {
      ctx.save();
      ctx.fillStyle = 'rgba(72, 54, 150, 0.35)';
      for (let i = 0; i < 7; i++) {
        const bx = this.wrapCoord(i * 260 - this.cameraX * 0.16, w + 260, 130);
        ctx.beginPath();
        ctx.moveTo(bx, h);
        ctx.lineTo(bx + 35, h - 180);
        ctx.lineTo(bx + 70, h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    },

    drawMountainLayer(ctx, w, h, color, parallax, baseRatio, ampRatio) {
      const span = w;
      const offset = this.wrapCoord(-this.cameraX * parallax, span, 0);
      const baseY = h * baseRatio;
      const amp = Math.min(w * 0.14, h * ampRatio);
      ctx.fillStyle = color;

      for (let copy = -1; copy <= 1; copy++) {
        const ox = offset + copy * span;
        ctx.beginPath();
        ctx.moveTo(ox, h);
        ctx.lineTo(ox, baseY + amp * 1.1);
        ctx.lineTo(ox + w * 0.16, baseY - amp * 0.4);
        ctx.lineTo(ox + w * 0.34, baseY + amp * 0.65);
        ctx.lineTo(ox + w * 0.52, baseY - amp);
        ctx.lineTo(ox + w * 0.72, baseY + amp * 0.55);
        ctx.lineTo(ox + w * 0.88, baseY - amp * 0.55);
        ctx.lineTo(ox + w, baseY + amp * 1.1);
        ctx.lineTo(ox + w, h);
        ctx.closePath();
        ctx.fill();
      }
    },

    drawDistantPalace(ctx, cx, cy) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = 0.88;

      const halo = ctx.createRadialGradient(0, -16, 12, 0, -16, 115);
      halo.addColorStop(0, 'rgba(255, 224, 130, 0.36)');
      halo.addColorStop(1, 'rgba(255, 224, 130, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, -16, 115, 0, Math.PI * 2);
      ctx.fill();

      // Floating base
      const rockGrad = ctx.createLinearGradient(0, 10, 0, 56);
      rockGrad.addColorStop(0, '#6272b5');
      rockGrad.addColorStop(1, '#313b6e');
      ctx.fillStyle = rockGrad;
      ctx.beginPath();
      ctx.moveTo(-88, 12);
      ctx.lineTo(88, 12);
      ctx.lineTo(48, 54);
      ctx.lineTo(-48, 54);
      ctx.closePath();
      ctx.fill();

      // Main towers
      ctx.fillStyle = '#e7ecff';
      ctx.fillRect(-58, -32, 22, 44);
      ctx.fillRect(36, -32, 22, 44);
      ctx.fillRect(-24, -56, 48, 68);

      // Arched palace windows
      ctx.fillStyle = '#ffd86b';
      ctx.fillRect(-8, -34, 16, 20);
      ctx.fillRect(-50, -18, 6, 12);
      ctx.fillRect(44, -18, 6, 12);

      // Golden domes & spires
      const spires = [
        { x: -47, y: -32, r: 12 },
        { x: 0, y: -56, r: 24 },
        { x: 47, y: -32, r: 12 }
      ];
      for (let i = 0; i < spires.length; i++) {
        const s = spires[i];
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(s.x - 1.5, s.y - s.r - 14, 3, 14);
      }
      ctx.restore();
    },

    drawFloatingIsland(ctx, x, y, w, h, hasTower, pal) {
      ctx.save();
      ctx.translate(x, y);

      const rockGrad = ctx.createLinearGradient(0, 0, 0, h);
      rockGrad.addColorStop(0, pal.islandRock);
      rockGrad.addColorStop(1, '#262d52');
      ctx.fillStyle = rockGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w, 0);
      ctx.lineTo(w * 0.74, h);
      ctx.lineTo(w * 0.46, h * 1.15);
      ctx.lineTo(w * 0.22, h * 0.82);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.islandGrass;
      ctx.beginPath();
      ctx.roundRect(-6, -10, w + 12, 18, 9);
      ctx.fill();

      if (hasTower) {
        ctx.fillStyle = '#d4e0ff';
        ctx.fillRect(w * 0.42, -44, 24, 34);
        ctx.fillStyle = '#ffd86b';
        ctx.beginPath();
        ctx.moveTo(w * 0.42 - 4, -44);
        ctx.lineTo(w * 0.42 + 12, -64);
        ctx.lineTo(w * 0.42 + 28, -44);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    },

    drawCloud(ctx, x, y, scale, alpha, fillColor) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      const cloudGrad = ctx.createLinearGradient(0, -35, 0, 24);
      if (fillColor === '#ffffff') {
        cloudGrad.addColorStop(0, 'rgba(222, 235, 255, ' + (alpha * 0.85) + ')');
        cloudGrad.addColorStop(1, 'rgba(148, 174, 222, ' + (alpha * 0.62) + ')');
      } else {
        cloudGrad.addColorStop(0, 'rgba(92, 102, 148, ' + alpha + ')');
        cloudGrad.addColorStop(1, 'rgba(54, 62, 100, ' + (alpha * 0.8) + ')');
      }

      ctx.fillStyle = cloudGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.arc(28, -12, 34, 0, Math.PI * 2);
      ctx.arc(64, -3, 27, 0, Math.PI * 2);
      ctx.arc(32, 10, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    renderParticles(ctx) {
      ctx.save();
      ctx.translate(-this.cameraX, -this.cameraY);
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        const ratio = Math.max(0, p.life / p.maxLife);
        ctx.globalAlpha = ratio;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * ratio, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }
  };
})(window);
