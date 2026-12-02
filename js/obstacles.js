(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  FC.Obstacles = {
    solids: [],
    movingSolids: [],
    hazards: [],
    rotatingHazards: [],
    fallingHazards: [],
    timedHazards: [],
    turrets: [],
    projectiles: [],
    lightningZones: [],
    windZones: [],
    crystalZones: [],
    time: 0,

    load(levelData) {
      this.time = 0;
      this.projectiles = [];

      this.solids = (levelData.solids || []).map((s, idx) => ({
        id: s.id || 'solid-' + idx,
        x: s.x,
        y: s.y,
        width: s.width,
        height: s.height,
        style: s.style || 'island',
        label: s.label || 'Platform'
      }));

      this.movingSolids = (levelData.movingSolids || []).map((m, idx) => ({
        id: m.id || 'moving-' + idx,
        startX: m.x,
        startY: m.y,
        x: m.x,
        y: m.y,
        width: m.width,
        height: m.height,
        dx: m.dx || 0,
        dy: m.dy || 0,
        speed: m.speed || 1.3,
        phase: m.phase || 0,
        moveTime: 0,
        requiresActivation: Boolean(m.requiresActivation),
        activated: !m.requiresActivation,
        style: m.style || 'barrier',
        isHazard: Boolean(m.isHazard),
        damage: m.damage || 20,
        label: m.label || 'Moving Barrier'
      }));

      this.hazards = (levelData.hazards || []).map((h, idx) => ({
        id: h.id || 'hazard-' + idx,
        x: h.x,
        y: h.y,
        radius: h.radius || 22,
        damage: h.damage || 25,
        kind: h.kind || 'crystal',
        label: h.label || 'Hazard'
      }));

      this.rotatingHazards = (levelData.rotatingHazards || []).map((r, idx) => ({
        id: r.id || 'rot-' + idx,
        cx: r.cx,
        cy: r.cy,
        armLength: r.armLength || 70,
        orbRadius: r.orbRadius || 16,
        speed: r.speed || 1.7,
        angle: r.angle || 0,
        damage: r.damage || 25,
        label: r.label || 'Spinning Crystal'
      }));

      this.fallingHazards = (levelData.fallingHazards || []).map((f, idx) => ({
        id: f.id || 'fall-' + idx,
        x: f.x,
        startY: f.y || 30,
        y: f.y || 30,
        radius: f.radius || 18,
        warningTime: f.warningTime || 1.1,
        interval: f.interval || 4.0,
        timer: f.offset || 0,
        state: 'IDLE',
        vy: 0,
        damage: f.damage || 25,
        label: 'Falling Crystal'
      }));

      this.timedHazards = (levelData.timedHazards || []).map((th, idx) => ({
        id: th.id || 'timed-hz-' + idx,
        x: th.x,
        y: th.y,
        width: th.width || 28,
        height: th.height || 140,
        period: th.period || 3.6,
        activeFraction: th.activeFraction || 0.45,
        timer: th.offset || 0,
        state: 'SAFE',
        damage: th.damage || 22,
        label: 'Energy Pulse'
      }));

      this.turrets = (levelData.turrets || []).map((tu, idx) => ({
        id: tu.id || 'turret-' + idx,
        x: tu.x,
        y: tu.y,
        dirX: tu.dirX || -1,
        dirY: tu.dirY || 0,
        speed: tu.speed || 260,
        interval: tu.interval || 3.0,
        timer: tu.offset || 0,
        chargeTime: 0.65,
        damage: tu.damage || 22,
        color: tu.color || '#ff7d95'
      }));

      this.lightningZones = (levelData.lightningZones || []).map((lz, idx) => ({
        id: lz.id || 'lightning-' + idx,
        x: lz.x,
        y: lz.y || 0,
        width: lz.width || 68,
        height: lz.height || 720,
        interval: lz.interval || 3.8,
        warningTime: 1.0,
        strikeTime: 0.36,
        timer: lz.offset || 0,
        state: 'IDLE',
        damage: lz.damage || 30,
        label: 'Lightning Strike'
      }));

      this.windZones = (levelData.windZones || []).map((wz, idx) => ({
        id: wz.id || 'wind-' + idx,
        x: wz.x,
        y: wz.y,
        width: wz.width,
        height: wz.height,
        forceX: wz.forceX || 0,
        forceY: wz.forceY || 0,
        gustPeriod: wz.gustPeriod || 0,
        gustActive: wz.gustPeriod ? false : true,
        gustWarning: false,
        gustTimer: wz.gustOffset || 0,
        label: wz.label || 'Wind Current'
      }));

      this.crystalZones = (levelData.crystalZones || []).map((cz, idx) => ({
        id: cz.id || 'czone-' + idx,
        x: cz.x,
        y: cz.y,
        width: cz.width,
        height: cz.height,
        kind: cz.kind || 'blue',
        label: cz.label || 'Crystal Zone'
      }));
    },

    getWindAt(x, y) {
      for (let i = 0; i < this.windZones.length; i++) {
        const wz = this.windZones[i];
        if (x >= wz.x && x <= wz.x + wz.width && y >= wz.y && y <= wz.y + wz.height) {
          if (wz.gustActive) {
            return { vx: wz.forceX, vy: wz.forceY, inZone: true, warning: false };
          }
          if (wz.gustWarning) {
            return { vx: wz.forceX * 0.25, vy: wz.forceY * 0.25, inZone: true, warning: true };
          }
          return { vx: 0, vy: 0, inZone: true, warning: false };
        }
      }
      const theme = FC.World.theme;
      if (theme === 'caverns') return { vx: 0, vy: 0, inZone: false, warning: false };
      if (theme === 'storm') return { vx: -58, vy: 10, inZone: false, warning: false };
      if (theme === 'bridges') return { vx: 48, vy: -4, inZone: false, warning: false };
      return { vx: 32, vy: 0, inZone: false, warning: false };
    },

    getAllSolids() {
      const list = this.solids.slice();
      for (let i = 0; i < this.movingSolids.length; i++) {
        if (!this.movingSolids[i].isHazard) {
          list.push(this.movingSolids[i]);
        }
      }
      const gateSolids = FC.Puzzles.getSolidGates();
      for (let i = 0; i < gateSolids.length; i++) {
        list.push(gateSolids[i]);
      }
      return list;
    },

    update(dt, player) {
      this.time += dt;
      const hitbox = player.getHitbox();
      const solids = this.getAllSolids();

      // Moving solids / barriers
      for (let i = 0; i < this.movingSolids.length; i++) {
        const m = this.movingSolids[i];
        if (m.activated) {
          m.moveTime += dt;
          const t = Math.sin(m.moveTime * m.speed + m.phase) * 0.5 + 0.5;
          m.x = m.startX + m.dx * t;
          m.y = m.startY + m.dy * t;
        }
        if (m.isHazard && FC.Physics.aabbOverlap(hitbox, m)) {
          FC.World.lastCollisionInfo = m.label;
          player.takeDamage(m.damage);
        }
      }

      // Static hazards
      for (let i = 0; i < this.hazards.length; i++) {
        const h = this.hazards[i];
        if (FC.Physics.aabbCircleOverlap(hitbox, h)) {
          FC.World.lastCollisionInfo = h.label;
          player.takeDamage(h.damage);
        }
      }

      // Rotating hazards
      for (let i = 0; i < this.rotatingHazards.length; i++) {
        const r = this.rotatingHazards[i];
        r.angle += r.speed * dt;
        for (let arm = 0; arm < 2; arm++) {
          const a = r.angle + arm * Math.PI;
          const ox = r.cx + Math.cos(a) * r.armLength;
          const oy = r.cy + Math.sin(a) * r.armLength;
          if (FC.Physics.aabbCircleOverlap(hitbox, { x: ox, y: oy, radius: r.orbRadius })) {
            FC.World.lastCollisionInfo = r.label;
            player.takeDamage(r.damage);
          }
        }
      }

      // Falling hazards
      for (let i = 0; i < this.fallingHazards.length; i++) {
        const f = this.fallingHazards[i];
        f.timer += dt;
        if (f.state === 'IDLE' && f.timer >= f.interval - f.warningTime) {
          f.state = 'WARNING';
          f.y = f.startY;
          f.vy = 0;
        } else if (f.state === 'WARNING' && f.timer >= f.interval) {
          f.state = 'FALLING';
          f.vy = 260;
        } else if (f.state === 'FALLING') {
          f.vy += 460 * dt;
          f.y += f.vy * dt;
          if (FC.Physics.aabbCircleOverlap(hitbox, { x: f.x, y: f.y, radius: f.radius })) {
            FC.World.lastCollisionInfo = f.label;
            player.takeDamage(f.damage);
          }
          if (f.y > FC.World.worldHeight + 40) {
            f.state = 'IDLE';
            f.timer = 0;
            f.y = f.startY;
            f.vy = 0;
          }
        }
      }

      // Timed pulsing hazards
      for (let i = 0; i < this.timedHazards.length; i++) {
        const th = this.timedHazards[i];
        th.timer = (th.timer + dt) % th.period;
        const ratio = th.timer / th.period;
        if (ratio < 1 - th.activeFraction - 0.16) {
          th.state = 'SAFE';
        } else if (ratio < 1 - th.activeFraction) {
          th.state = 'WARNING';
        } else {
          th.state = 'ACTIVE';
          if (FC.Physics.aabbOverlap(hitbox, th)) {
            FC.World.lastCollisionInfo = th.label;
            player.takeDamage(th.damage);
          }
        }
      }

      // Projectile turrets
      for (let i = 0; i < this.turrets.length; i++) {
        const tu = this.turrets[i];
        tu.timer += dt;
        if (tu.timer >= tu.interval) {
          tu.timer = 0;
          const len = Math.hypot(tu.dirX, tu.dirY) || 1;
          this.projectiles.push({
            x: tu.x,
            y: tu.y,
            vx: (tu.dirX / len) * tu.speed,
            vy: (tu.dirY / len) * tu.speed,
            radius: 10,
            damage: tu.damage,
            color: tu.color,
            life: 4.5
          });
        }
      }

      // Active projectiles
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const pr = this.projectiles[i];
        pr.x += pr.vx * dt;
        pr.y += pr.vy * dt;
        pr.life -= dt;

        let remove =
          pr.life <= 0 ||
          pr.x < -30 ||
          pr.x > FC.World.worldWidth + 30 ||
          pr.y < -30 ||
          pr.y > FC.World.worldHeight + 30;

        if (!remove && FC.Physics.aabbCircleOverlap(hitbox, pr)) {
          FC.World.lastCollisionInfo = 'Magical Projectile';
          player.takeDamage(pr.damage);
          remove = true;
        }

        if (!remove) {
          for (let j = 0; j < solids.length; j++) {
            if (FC.Physics.aabbCircleOverlap(solids[j], pr)) {
              FC.World.spawnBurst(pr.x, pr.y, pr.color, 5);
              remove = true;
              break;
            }
          }
        }

        if (remove) {
          this.projectiles.splice(i, 1);
        }
      }

      // Lightning strike zones
      for (let i = 0; i < this.lightningZones.length; i++) {
        const lz = this.lightningZones[i];
        lz.timer += dt;
        const cycle = lz.interval;
        const pos = lz.timer % cycle;

        if (pos < cycle - lz.warningTime - lz.strikeTime) {
          lz.state = 'IDLE';
        } else if (pos < cycle - lz.strikeTime) {
          lz.state = 'WARNING';
        } else {
          if (lz.state !== 'STRIKE') {
            FC.AudioManager.playLightning();
          }
          lz.state = 'STRIKE';
          if (FC.Physics.aabbOverlap(hitbox, lz)) {
            FC.World.lastCollisionInfo = lz.label;
            player.takeDamage(lz.damage);
          }
        }
      }

      // Wind zones
      let activeWind = null;
      player.windForceX = 0;
      player.windForceY = 0;

      for (let i = 0; i < this.windZones.length; i++) {
        const wz = this.windZones[i];
        if (wz.gustPeriod > 0) {
          wz.gustTimer = (wz.gustTimer + dt) % wz.gustPeriod;
          const warnStart = wz.gustPeriod * 0.45;
          const activeStart = wz.gustPeriod * 0.62;
          wz.gustWarning = wz.gustTimer >= warnStart && wz.gustTimer < activeStart;
          wz.gustActive = wz.gustTimer >= activeStart;
        } else {
          wz.gustWarning = false;
          wz.gustActive = true;
        }

        if (wz.gustActive && FC.Physics.aabbOverlap(hitbox, wz)) {
          player.windForceX += wz.forceX;
          player.windForceY += wz.forceY;
          activeWind = wz;
        }
      }
      FC.HUD.updateWindDisplay(activeWind);

      // Crystal zones
      player.speedModifier = 1;
      player.zoneProtected = false;
      for (let i = 0; i < this.crystalZones.length; i++) {
        const cz = this.crystalZones[i];
        if (FC.Physics.aabbOverlap(hitbox, cz)) {
          if (cz.kind === 'blue') {
            player.energy = Math.min(player.maxEnergy, player.energy + 18 * dt);
          } else if (cz.kind === 'purple') {
            player.speedModifier = 0.62;
          } else if (cz.kind === 'green') {
            player.zoneProtected = true;
          }
        }
      }
    },

    render(ctx, cameraX, cameraY, theme) {
      ctx.save();
      ctx.translate(-cameraX, -cameraY);

      for (let i = 0; i < this.crystalZones.length; i++) {
        const cz = this.crystalZones[i];
        ctx.fillStyle =
          cz.kind === 'blue'
            ? 'rgba(92, 225, 230, 0.18)'
            : cz.kind === 'purple'
            ? 'rgba(175, 105, 255, 0.22)'
            : 'rgba(110, 247, 167, 0.18)';
        ctx.strokeStyle =
          cz.kind === 'blue' ? '#5ce1e6' : cz.kind === 'purple' ? '#c792ff' : '#6ef7a7';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(cz.x, cz.y, cz.width, cz.height, 14);
        ctx.fill();
        ctx.stroke();
      }

      for (let i = 0; i < this.windZones.length; i++) {
        const wz = this.windZones[i];
        if (wz.gustWarning) {
          ctx.save();
          const cx = wz.x + wz.width * 0.5;
          const cy = wz.y + wz.height * 0.5;
          const warnGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(wz.width, wz.height) * 0.52);
          warnGrad.addColorStop(0, 'rgba(255, 216, 107, 0.14)');
          warnGrad.addColorStop(1, 'rgba(255, 216, 107, 0)');
          ctx.fillStyle = warnGrad;
          ctx.fillRect(wz.x, wz.y, wz.width, wz.height);
          ctx.restore();
        }
      }

      for (let i = 0; i < this.solids.length; i++) {
        this.drawSolid(ctx, this.solids[i], theme);
      }

      for (let i = 0; i < this.movingSolids.length; i++) {
        this.drawSolid(ctx, this.movingSolids[i], theme);
      }

      // Timed hazards
      for (let i = 0; i < this.timedHazards.length; i++) {
        const th = this.timedHazards[i];
        if (th.state === 'SAFE') {
          ctx.strokeStyle = 'rgba(140, 200, 255, 0.28)';
          ctx.setLineDash([5, 5]);
          ctx.strokeRect(th.x, th.y, th.width, th.height);
          ctx.setLineDash([]);
        } else {
          ctx.fillStyle = th.state === 'ACTIVE' ? 'rgba(255, 77, 109, 0.78)' : 'rgba(255, 216, 107, 0.35)';
          ctx.strokeStyle = th.state === 'ACTIVE' ? '#ffd1dc' : '#ffe066';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(th.x, th.y, th.width, th.height, 8);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Turrets & Projectiles
      for (let i = 0; i < this.turrets.length; i++) {
        const tu = this.turrets[i];
        const charging = tu.timer >= tu.interval - tu.chargeTime;
        ctx.fillStyle = '#384175';
        ctx.strokeStyle = charging ? '#ffd86b' : tu.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(tu.x, tu.y, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      for (let i = 0; i < this.projectiles.length; i++) {
        const pr = this.projectiles[i];
        ctx.fillStyle = pr.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      for (let i = 0; i < this.hazards.length; i++) {
        this.drawHazardOrb(ctx, this.hazards[i]);
      }

      for (let i = 0; i < this.rotatingHazards.length; i++) {
        const r = this.rotatingHazards[i];
        ctx.strokeStyle = 'rgba(255, 216, 107, 0.45)';
        ctx.lineWidth = 3;
        const x1 = r.cx + Math.cos(r.angle) * r.armLength;
        const y1 = r.cy + Math.sin(r.angle) * r.armLength;
        const x2 = r.cx - Math.cos(r.angle) * r.armLength;
        const y2 = r.cy - Math.sin(r.angle) * r.armLength;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.fillStyle = '#ffd86b';
        ctx.beginPath();
        ctx.arc(r.cx, r.cy, 7, 0, Math.PI * 2);
        ctx.fill();

        this.drawHazardOrb(ctx, { x: x1, y: y1, radius: r.orbRadius });
        this.drawHazardOrb(ctx, { x: x2, y: y2, radius: r.orbRadius });
      }

      for (let i = 0; i < this.fallingHazards.length; i++) {
        const f = this.fallingHazards[i];
        if (f.state === 'WARNING') {
          ctx.strokeStyle = 'rgba(255, 93, 115, 0.7)';
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(f.x, f.startY);
          ctx.lineTo(f.x, 700);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = '#ff5d73';
          ctx.font = 'bold 16px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('▼', f.x, f.startY + 26);
        }
        if (f.state !== 'IDLE') {
          ctx.fillStyle = '#ff6b9d';
          ctx.strokeStyle = '#ffd6e7';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(f.x, f.y + f.radius);
          ctx.lineTo(f.x - f.radius * 0.7, f.y - f.radius);
          ctx.lineTo(f.x + f.radius * 0.7, f.y - f.radius);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }

      for (let i = 0; i < this.lightningZones.length; i++) {
        const lz = this.lightningZones[i];
        if (lz.state === 'WARNING') {
          ctx.fillStyle = 'rgba(255, 224, 102, 0.18)';
          ctx.fillRect(lz.x, lz.y, lz.width, lz.height);
          ctx.strokeStyle = '#ffe066';
          ctx.lineWidth = 2;
          ctx.strokeRect(lz.x, lz.y, lz.width, lz.height);
        } else if (lz.state === 'STRIKE') {
          ctx.fillStyle = 'rgba(210, 235, 255, 0.42)';
          ctx.fillRect(lz.x, lz.y, lz.width, lz.height);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 5;
          const midX = lz.x + lz.width * 0.5;
          ctx.beginPath();
          ctx.moveTo(midX, lz.y);
          for (let yy = 60; yy <= lz.height; yy += 60) {
            ctx.lineTo(midX + (yy % 120 === 0 ? -1 : 1) * 14, yy);
          }
          ctx.stroke();
        }
      }

      ctx.restore();
    },

    drawSolid(ctx, s, theme) {
      ctx.save();

      if (s.isHazard) {
        // Crackling magical energy barrier pylon
        const grad = ctx.createLinearGradient(s.x, s.y, s.x + s.width, s.y);
        grad.addColorStop(0, '#541232');
        grad.addColorStop(0.5, '#b8255f');
        grad.addColorStop(1, '#541232');
        ctx.fillStyle = grad;
        ctx.strokeStyle = '#ff9eb5';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(s.x, s.y, s.width, s.height, 8);
        ctx.fill();
        ctx.stroke();

        // Glowing inner energy core line
        ctx.strokeStyle = 'rgba(255, 225, 235, 0.78)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x + s.width * 0.5, s.y + 8);
        ctx.lineTo(s.x + s.width * 0.5, s.y + s.height - 8);
        ctx.stroke();
        ctx.restore();
        return;
      }

      let topColor = '#188f50';
      let topHighlight = '#44db80';
      let bodyTop = '#6e4225';
      let bodyBot = '#2e180b';
      let rimStroke = '#211107';

      if (theme === 'caverns') {
        topColor = '#1ca6cc';
        topHighlight = '#56e6ff';
        bodyTop = '#44287a';
        bodyBot = '#190b33';
        rimStroke = '#15082b';
      } else if (theme === 'storm') {
        topColor = '#745cc7';
        topHighlight = '#b39cff';
        bodyTop = '#413e54';
        bodyBot = '#181724';
        rimStroke = '#11101c';
      } else if (theme === 'palace') {
        topColor = '#d99e26';
        topHighlight = '#ffe17d';
        bodyTop = '#cbb486';
        bodyBot = '#735e3c';
        rimStroke = '#47381f';
      } else if (s.style === 'bridge') {
        topColor = '#9c7d54';
        topHighlight = '#cfa974';
        bodyTop = '#705a41';
        bodyBot = '#36291c';
        rimStroke = '#241a10';
      } else if (s.style === 'ruin') {
        topColor = '#727e9e';
        topHighlight = '#a4b2d6';
        bodyTop = '#574c42';
        bodyBot = '#29221c';
        rimStroke = '#1a1510';
      }

      // Solid drop shadow beneath platform
      ctx.fillStyle = 'rgba(6, 9, 26, 0.5)';
      ctx.beginPath();
      ctx.roundRect(s.x + 5, s.y + 8, s.width, s.height, 10);
      ctx.fill();

      // Main sculpted body
      const grad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + s.height);
      grad.addColorStop(0, bodyTop);
      grad.addColorStop(1, bodyBot);
      ctx.fillStyle = grad;
      ctx.strokeStyle = rimStroke;
      ctx.lineWidth = 1.6;

      if (s.style === 'island' && s.height >= 40) {
        // Tapered rocky floating island base + grass cap
        ctx.beginPath();
        ctx.moveTo(s.x + 6, s.y + 8);
        ctx.lineTo(s.x + s.width - 6, s.y + 8);
        ctx.lineTo(s.x + s.width * 0.86, s.y + s.height);
        ctx.lineTo(s.x + s.width * 0.52, s.y + s.height + 12);
        ctx.lineTo(s.x + s.width * 0.16, s.y + s.height - 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Lush layered turf cap
        const capGrad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + 15);
        capGrad.addColorStop(0, topHighlight);
        capGrad.addColorStop(1, topColor);
        ctx.fillStyle = capGrad;
        ctx.beginPath();
        ctx.roundRect(s.x - 4, s.y, s.width + 8, 14, 7);
        ctx.fill();
      } else {
        // Carved stone bridge or arcane pillar
        ctx.beginPath();
        ctx.roundRect(s.x, s.y, s.width, s.height, 7);
        ctx.fill();
        ctx.stroke();

        // Stone masonry joint lines for bridge / marble realism
        ctx.strokeStyle = 'rgba(12, 16, 40, 0.35)';
        ctx.lineWidth = 1.5;
        if (s.width >= 90) {
          for (let bx = s.x + 36; bx < s.x + s.width - 18; bx += 42) {
            ctx.beginPath();
            ctx.moveTo(bx, s.y + 8);
            ctx.lineTo(bx, s.y + Math.min(s.height - 4, 28));
            ctx.stroke();
          }
        }

        // Top trimmed ledge
        const capGrad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + 8);
        capGrad.addColorStop(0, topHighlight);
        capGrad.addColorStop(1, topColor);
        ctx.fillStyle = capGrad;
        ctx.beginPath();
        ctx.roundRect(s.x + 1, s.y, Math.max(8, s.width - 2), Math.min(8, s.height * 0.32), 4);
        ctx.fill();
      }

      ctx.restore();
    },

    drawHazardOrb(ctx, h) {
      const r = h.radius * (1 + Math.sin(this.time * 5.2) * 0.07);
      ctx.save();
      ctx.translate(h.x, h.y);

      const glow = ctx.createRadialGradient(0, 0, 3, 0, 0, r * 1.9);
      glow.addColorStop(0, 'rgba(255, 110, 140, 0.85)');
      glow.addColorStop(0.5, 'rgba(255, 45, 95, 0.35)');
      glow.addColorStop(1, 'rgba(255, 45, 95, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Rotating arcane spikes
      ctx.rotate(this.time * 1.6);
      ctx.fillStyle = '#ff6b8b';
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / 8);
        ctx.beginPath();
        ctx.moveTo(-3.5, -r * 0.72);
        ctx.lineTo(0, -r * 1.15);
        ctx.lineTo(3.5, -r * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Metallic-crimson core
      const coreGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, 2, 0, 0, r * 0.82);
      coreGrad.addColorStop(0, '#ffd6e0');
      coreGrad.addColorStop(0.45, '#ff3d68');
      coreGrad.addColorStop(1, '#75102d');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  };
})(window);
