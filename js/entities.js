(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  FC.Entities = {
    stars: [],
    coins: [],
    chests: [],
    energyPickups: [],
    checkpoints: [],
    portal: null,
    time: 0,

    load(levelData) {
      this.time = 0;
      const lvlId = levelData.id || 1;

      this.stars = (levelData.stars || []).map((s, idx) => ({
        id: s.id || 'L' + lvlId + '-star-' + idx,
        x: s.x,
        y: s.y,
        baseY: s.y,
        radius: 17,
        collected: false
      }));

      this.coins = (levelData.coins || []).map((c, idx) => ({
        id: c.id || 'L' + lvlId + '-coin-' + idx,
        x: c.x,
        y: c.y,
        baseY: c.y,
        radius: 11,
        collected: false
      }));

      this.chests = (levelData.chests || []).map((ch, idx) => ({
        id: ch.id || 'L' + lvlId + '-chest-' + idx,
        x: ch.x,
        y: ch.y,
        width: 44,
        height: 32,
        coinReward: ch.coinReward || 10,
        opened: false,
        openAnim: 0
      }));

      this.energyPickups = (levelData.energyPickups || []).map((e, idx) => ({
        id: e.id || 'L' + lvlId + '-energy-' + idx,
        x: e.x,
        y: e.y,
        baseY: e.y,
        radius: 16,
        kind: e.kind || 'crystal',
        amount: e.amount || 35,
        collected: false
      }));

      this.checkpoints = (levelData.checkpoints || []).map((cp, idx) => ({
        id: cp.id || 'L' + lvlId + '-cp-' + idx,
        index: idx + 1,
        x: cp.x,
        y: cp.y,
        respawnX: cp.respawnX !== undefined ? cp.respawnX : cp.x - 40,
        respawnY: cp.respawnY !== undefined ? cp.respawnY : cp.y - 45,
        radius: 26,
        activated: false
      }));

      if (levelData.portal) {
        this.portal = {
          x: levelData.portal.x,
          y: levelData.portal.y,
          radiusX: 34,
          radiusY: 54,
          requiredStars: levelData.requiredStars || 3,
          unlocked: false,
          triggered: false
        };
      } else {
        this.portal = null;
      }
    },

    update(dt, player, game) {
      this.time += dt;
      const hitbox = player.getHitbox();

      // Stars
      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i];
        if (s.collected) continue;
        s.y = s.baseY + Math.sin(this.time * 3.2 + i) * 7;

        if (FC.Physics.aabbCircleOverlap(hitbox, { x: s.x, y: s.y, radius: s.radius + 6 })) {
          s.collected = true;
          game.starsCollected += 1;
          player.score += 100;
          FC.AudioManager.playStar();
          FC.World.spawnBurst(s.x, s.y, '#ffd86b', 14);
          FC.HUD.showNotice('Star Collected! (' + game.starsCollected + '/' + this.stars.length + ')', '#ffd86b');
        }
      }

      // Magical Coins
      for (let i = 0; i < this.coins.length; i++) {
        const c = this.coins[i];
        if (c.collected) continue;
        c.y = c.baseY + Math.sin(this.time * 4.1 + i * 0.7) * 5;

        if (FC.Physics.aabbCircleOverlap(hitbox, { x: c.x, y: c.y, radius: c.radius + 6 })) {
          c.collected = true;
          game.runCoins += 1;
          player.score += 25;
          const isNew = FC.SaveSystem.recordUniqueCoin(c.id);
          FC.AudioManager.playCoin();
          FC.World.spawnBurst(c.x, c.y, '#ffe066', 8);
          if (isNew) {
            FC.Achievements.evaluate();
          }
        }
      }

      // Treasure Chests
      for (let i = 0; i < this.chests.length; i++) {
        const ch = this.chests[i];
        if (ch.opened) {
          ch.openAnim = Math.min(1, ch.openAnim + dt * 3.2);
          continue;
        }
        if (FC.Physics.aabbOverlap(hitbox, ch)) {
          ch.opened = true;
          game.runChests += 1;
          game.runCoins += ch.coinReward;
          player.score += 150;
          const isNewChest = FC.SaveSystem.recordUniqueChest(ch.id, ch.coinReward);
          FC.AudioManager.playChest();
          FC.World.spawnBurst(ch.x + ch.width * 0.5, ch.y, '#ffd86b', 18);
          FC.HUD.showNotice(
            isNewChest
              ? 'Treasure Chest Opened! +' + ch.coinReward + ' Coins'
              : 'Treasure Chest Opened! (+150 Score)',
            '#ffd86b'
          );
          if (isNewChest) {
            FC.Achievements.evaluate();
          }
        }
      }

      // Crystal / Storm Energy pickups
      for (let i = 0; i < this.energyPickups.length; i++) {
        const ep = this.energyPickups[i];
        if (ep.collected) continue;
        ep.y = ep.baseY + Math.cos(this.time * 3.4 + i) * 6;

        if (FC.Physics.aabbCircleOverlap(hitbox, { x: ep.x, y: ep.y, radius: ep.radius + 6 })) {
          ep.collected = true;
          player.energy = Math.min(player.maxEnergy, player.energy + ep.amount);
          player.score += 50;
          FC.AudioManager.playEnergy();
          const color = ep.kind === 'storm' ? '#c792ff' : '#5ce1e6';
          FC.World.spawnBurst(ep.x, ep.y, color, 12);
          FC.HUD.showNotice(
            (ep.kind === 'storm' ? 'Storm' : 'Crystal') + ' Energy +' + ep.amount,
            color
          );
        }
      }

      // Checkpoints (Phase 14)
      for (let i = 0; i < this.checkpoints.length; i++) {
        const cp = this.checkpoints[i];
        if (cp.activated) continue;
        if (FC.Physics.aabbCircleOverlap(hitbox, { x: cp.x, y: cp.y, radius: cp.radius + 6 })) {
          cp.activated = true;
          game.setActiveCheckpoint(cp);
          FC.AudioManager.playCheckpoint();
          FC.World.spawnBurst(cp.x, cp.y, '#7cf5e8', 16);
          FC.HUD.showNotice('Checkpoint ' + cp.index + ' Activated!', '#7cf5e8');
        }
      }

      // Exit Portal
      if (this.portal) {
        const wasUnlocked = this.portal.unlocked;
        this.portal.unlocked = game.starsCollected >= this.portal.requiredStars;
        if (!wasUnlocked && this.portal.unlocked) {
          FC.AudioManager.playSwitch();
          FC.HUD.showNotice('Portal Activated! Fly into the portal!', '#7cf5a8');
        }

        const portalBox = {
          x: this.portal.x - this.portal.radiusX,
          y: this.portal.y - this.portal.radiusY,
          width: this.portal.radiusX * 2,
          height: this.portal.radiusY * 2
        };

        if (FC.Physics.aabbOverlap(hitbox, portalBox)) {
          if (this.portal.unlocked && !this.portal.triggered) {
            this.portal.triggered = true;
            FC.AudioManager.playPortal();
            FC.World.spawnBurst(this.portal.x, this.portal.y, '#ffd86b', 24);
            game.handlePortalReached();
          } else if (!this.portal.unlocked) {
            const need = this.portal.requiredStars - game.starsCollected;
            FC.HUD.showNotice(
              'Collect ' + need + ' more star' + (need === 1 ? '' : 's') + ' to unlock the portal!',
              '#ffd86b'
            );
          }
        }
      }
    },

    render(ctx, cameraX, cameraY) {
      ctx.save();
      ctx.translate(-cameraX, -cameraY);

      for (let i = 0; i < this.checkpoints.length; i++) {
        this.drawCheckpoint(ctx, this.checkpoints[i], this.time);
      }

      for (let i = 0; i < this.chests.length; i++) {
        this.drawChest(ctx, this.chests[i]);
      }

      for (let i = 0; i < this.coins.length; i++) {
        const c = this.coins[i];
        if (!c.collected) this.drawCoin(ctx, c.x, c.y, c.radius, this.time * 4 + i);
      }

      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i];
        if (!s.collected) this.drawStar(ctx, s.x, s.y, s.radius, this.time * 1.8 + i);
      }

      for (let i = 0; i < this.energyPickups.length; i++) {
        const ep = this.energyPickups[i];
        if (!ep.collected) this.drawEnergyPickup(ctx, ep, this.time);
      }

      if (this.portal) {
        this.drawPortal(ctx, this.portal, this.time);
      }

      ctx.restore();
    },

    drawCoin(ctx, x, y, r, phase) {
      const spin = Math.max(0.28, Math.abs(Math.cos(phase)));
      ctx.save();
      ctx.translate(x, y);

      const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 1.65);
      aura.addColorStop(0, 'rgba(255, 224, 102, 0.4)');
      aura.addColorStop(1, 'rgba(255, 224, 102, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.65, 0, Math.PI * 2);
      ctx.fill();

      ctx.scale(spin, 1);

      const coinGrad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 1, 0, 0, r);
      coinGrad.addColorStop(0, '#fff7c2');
      coinGrad.addColorStop(0.55, '#ffd043');
      coinGrad.addColorStop(1, '#b87108');
      ctx.fillStyle = coinGrad;
      ctx.strokeStyle = '#fff3b0';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(130, 70, 0, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    },

    drawChest(ctx, ch) {
      ctx.save();
      ctx.translate(ch.x, ch.y);

      const w = ch.width;
      const h = ch.height;

      // Ambient treasure glow
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.45, 4, w * 0.5, h * 0.45, w * 0.95);
      glow.addColorStop(0, ch.opened ? 'rgba(124, 245, 168, 0.35)' : 'rgba(255, 216, 107, 0.42)');
      glow.addColorStop(1, 'rgba(255, 216, 107, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.45, w * 0.95, 0, Math.PI * 2);
      ctx.fill();

      // Golden rays when opened
      if (ch.openAnim > 0.15) {
        ctx.save();
        ctx.globalAlpha = ch.openAnim * 0.5;
        ctx.fillStyle = '#ffe680';
        ctx.beginPath();
        ctx.moveTo(w * 0.2, 12);
        ctx.lineTo(w * 0.05, -18);
        ctx.lineTo(w * 0.95, -18);
        ctx.lineTo(w * 0.8, 12);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Mahogany chest base
      const woodGrad = ctx.createLinearGradient(0, 12, 0, h);
      woodGrad.addColorStop(0, '#8f4b22');
      woodGrad.addColorStop(1, '#4c240e');
      ctx.fillStyle = woodGrad;
      ctx.strokeStyle = '#ffd86b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(1, 12, w - 2, h - 12, 5);
      ctx.fill();
      ctx.stroke();

      // Vertical brass straps
      ctx.fillStyle = '#f5c242';
      ctx.fillRect(8, 12, 4, h - 13);
      ctx.fillRect(w - 12, 12, 4, h - 13);

      // Barrel-vaulted curved lid
      const lift = ch.openAnim * 9;
      const lidGrad = ctx.createLinearGradient(0, -lift, 0, 14 - lift);
      lidGrad.addColorStop(0, '#b56530');
      lidGrad.addColorStop(1, '#6e3615');
      ctx.fillStyle = lidGrad;
      ctx.beginPath();
      ctx.moveTo(0, 13 - lift);
      ctx.quadraticCurveTo(w * 0.5, -5 - lift, w, 13 - lift);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Brass straps on lid
      ctx.fillStyle = '#ffd86b';
      ctx.fillRect(8, 5 - lift, 4, 8);
      ctx.fillRect(w - 12, 5 - lift, 4, 8);

      // Ornate jewel clasp
      ctx.fillStyle = '#ffd86b';
      ctx.beginPath();
      ctx.roundRect(w * 0.5 - 5, 9 - lift * 0.55, 10, 9, 3);
      ctx.fill();
      ctx.fillStyle = ch.opened ? '#7cf5a8' : '#5ce1e6';
      ctx.beginPath();
      ctx.arc(w * 0.5, 13.5 - lift * 0.55, 2.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    },

    drawCheckpoint(ctx, cp, t) {
      ctx.save();
      ctx.translate(cp.x, cp.y);

      const color = cp.activated ? '#7cf5e8' : '#9aa8db';
      const glow = ctx.createRadialGradient(0, -10, 4, 0, -10, 34);
      glow.addColorStop(0, cp.activated ? 'rgba(124, 245, 232, 0.55)' : 'rgba(150, 165, 214, 0.25)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -10, 34, 0, Math.PI * 2);
      ctx.fill();

      // Sculpted stone pedestal
      const pedGrad = ctx.createLinearGradient(-12, 6, 12, 22);
      pedGrad.addColorStop(0, '#5a669e');
      pedGrad.addColorStop(1, '#2b335c');
      ctx.fillStyle = pedGrad;
      ctx.beginPath();
      ctx.roundRect(-12, 8, 24, 14, 4);
      ctx.fill();

      // Floating faceted beacon crystal
      const bob = Math.sin(t * 3 + cp.index) * 3.5;
      ctx.fillStyle = color;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -26 + bob);
      ctx.lineTo(10, -10 + bob);
      ctx.lineTo(0, 5 + bob);
      ctx.lineTo(-10, -10 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    },

    drawStar(ctx, x, y, r, rot) {
      ctx.save();
      ctx.translate(x, y);

      const glow = ctx.createRadialGradient(0, 0, 3, 0, 0, r * 1.9);
      glow.addColorStop(0, 'rgba(255, 240, 140, 0.92)');
      glow.addColorStop(0.55, 'rgba(255, 198, 64, 0.35)');
      glow.addColorStop(1, 'rgba(255, 198, 64, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(Math.sin(rot) * 0.25);
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.46;
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        const px = Math.cos(angle) * rad;
        const py = Math.sin(angle) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = '#ffe066';
      ctx.strokeStyle = '#fff9d6';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    },

    drawEnergyPickup(ctx, ep, t) {
      const isStorm = ep.kind === 'storm';
      const primary = isStorm ? '#c792ff' : '#5ce1e6';
      const glowColor = isStorm ? 'rgba(180, 110, 255, 0.5)' : 'rgba(92, 225, 230, 0.5)';

      ctx.save();
      ctx.translate(ep.x, ep.y);
      const pulse = 1 + Math.sin(t * 5) * 0.1;
      ctx.scale(pulse, pulse);

      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, ep.radius * 1.8);
      glow.addColorStop(0, glowColor);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, ep.radius * 1.8, 0, Math.PI * 2);
      ctx.fill();

      if (isStorm) {
        ctx.fillStyle = primary;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(3, -15);
        ctx.lineTo(-9, 1);
        ctx.lineTo(-1, 1);
        ctx.lineTo(-4, 15);
        ctx.lineTo(9, -2);
        ctx.lineTo(1, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = primary;
        ctx.strokeStyle = '#e2ffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -16);
        ctx.lineTo(11, 0);
        ctx.lineTo(0, 16);
        ctx.lineTo(-11, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    },

    drawPortal(ctx, portal, t) {
      ctx.save();
      ctx.translate(portal.x, portal.y);

      const rx = portal.radiusX;
      const ry = portal.radiusY;
      const outerColor = portal.unlocked ? 'rgba(92, 245, 220, 0.78)' : 'rgba(145, 130, 210, 0.36)';
      const innerColor = portal.unlocked ? '#8effef' : '#857eb8';

      const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, ry * 1.75);
      glow.addColorStop(0, outerColor);
      glow.addColorStop(0.55, portal.unlocked ? 'rgba(60, 200, 235, 0.25)' : 'rgba(110, 100, 180, 0.12)');
      glow.addColorStop(1, 'rgba(92, 225, 230, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 1.85, ry * 1.65, 0, 0, Math.PI * 2);
      ctx.fill();

      // Swirling dimensional core
      const coreGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, ry * 0.9);
      coreGrad.addColorStop(0, portal.unlocked ? 'rgba(215, 255, 252, 0.85)' : 'rgba(120, 128, 190, 0.4)');
      coreGrad.addColorStop(0.65, portal.unlocked ? 'rgba(40, 205, 230, 0.55)' : 'rgba(42, 48, 92, 0.65)');
      coreGrad.addColorStop(1, 'rgba(18, 26, 66, 0.75)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.88, ry * 0.9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Inner counter-rotating arcane ring
      ctx.strokeStyle = portal.unlocked ? 'rgba(140, 255, 238, 0.6)' : 'rgba(155, 165, 215, 0.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.68, ry * 0.72, 0, -t * 1.5, Math.PI * 2 - t * 1.5);
      ctx.stroke();
      ctx.setLineDash([]);

      // Outer golden rune rim
      ctx.lineWidth = portal.unlocked ? 4.5 : 2.8;
      ctx.strokeStyle = portal.unlocked ? '#ffd86b' : '#8f98cc';
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 6; i++) {
        const a = t * (portal.unlocked ? 2.4 : 0.7) + (Math.PI * 2 * i) / 6;
        const px = Math.cos(a) * rx;
        const py = Math.sin(a) * ry;
        ctx.fillStyle = innerColor;
        ctx.beginPath();
        ctx.arc(px, py, portal.unlocked ? 3.8 : 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = portal.unlocked ? '#9effd6' : '#ffe399';
      ctx.fillText(
        portal.unlocked ? 'PORTAL OPEN' : 'NEED ' + portal.requiredStars + ' ★',
        0,
        -ry - 14
      );

      ctx.restore();
    }
  };
})(window);
