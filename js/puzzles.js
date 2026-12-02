(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  const SWITCH_COLORS = {
    blue: '#4ea8ff',
    green: '#6ef7a7',
    purple: '#c792ff',
    golden: '#ffd86b',
    crystal: '#5ce1e6',
    storm: '#c792ff'
  };

  FC.Puzzles = {
    switches: [],
    pressurePlates: [],
    gates: [],
    secretPlatforms: [],
    time: 0,
    activePuzzleUI: null,

    load(levelData) {
      this.time = 0;
      this.activePuzzleUI = null;

      this.switches = (levelData.switches || []).map((sw, idx) => ({
        id: sw.id || 'sw-' + idx,
        x: sw.x,
        y: sw.y,
        radius: 18,
        kind: sw.kind || 'crystal',
        gateId: sw.gateId || null,
        platformId: sw.platformId || null,
        secretId: sw.secretId || null,
        rewardCoins: sw.rewardCoins || 0,
        activated: false,
        message: sw.message || 'Switch Activated!'
      }));

      this.pressurePlates = (levelData.pressurePlates || []).map((pp, idx) => ({
        id: pp.id || 'plate-' + idx,
        x: pp.x,
        y: pp.y,
        width: pp.width || 64,
        height: 12,
        gateId: pp.gateId || null,
        platformId: pp.platformId || null,
        permanent: Boolean(pp.permanent),
        active: false,
        wasActive: false,
        message: pp.message || 'Pressure Plate Activated!'
      }));

      this.gates = (levelData.gates || []).map((g, idx) => ({
        id: g.id || 'gate-' + idx,
        name: g.name || 'Magical Gate',
        x: g.x,
        y: g.y,
        width: g.width || 30,
        height: g.height || 180,
        theme: levelData.theme || 'crystal',
        requiredSwitches: Array.isArray(g.requiredSwitches) ? g.requiredSwitches.slice() : null,
        timedDuration: g.timedDuration || 0,
        timerRemaining: 0,
        open: false,
        openProgress: 0
      }));

      this.secretPlatforms = (levelData.secretPlatforms || []).map((sp, idx) => ({
        id: sp.id || 'secret-' + idx,
        x: sp.x,
        y: sp.y,
        width: sp.width,
        height: sp.height,
        revealed: Boolean(sp.revealed),
        alpha: sp.revealed ? 1 : 0,
        label: sp.label || 'Hidden Path'
      }));
    },

    triggerTarget(obj, player) {
      if (obj.gateId) {
        for (let j = 0; j < this.gates.length; j++) {
          const g = this.gates[j];
          if (g.id !== obj.gateId) continue;

          if (g.requiredSwitches && g.requiredSwitches.length > 0) {
            const count = this.countActivatedSwitches(g.requiredSwitches);
            if (count >= g.requiredSwitches.length) {
              g.open = true;
              FC.AudioManager.playGate();
              FC.HUD.showNotice(g.name + ' Unlocked!', '#7cf5a8');
            } else {
              FC.HUD.showNotice(g.name + ': ' + count + '/' + g.requiredSwitches.length + ' switches', '#ffd86b');
            }
          } else {
            g.open = true;
            if (g.timedDuration > 0) {
              g.timerRemaining = g.timedDuration;
            }
            FC.AudioManager.playGate();
          }
        }
      }

      if (obj.platformId) {
        for (let j = 0; j < FC.Obstacles.movingSolids.length; j++) {
          const m = FC.Obstacles.movingSolids[j];
          if (m.id === obj.platformId) {
            m.activated = true;
          }
        }
      }

      if (obj.secretId) {
        for (let j = 0; j < this.secretPlatforms.length; j++) {
          if (this.secretPlatforms[j].id === obj.secretId) {
            this.secretPlatforms[j].revealed = true;
          }
        }
      }

      if (obj.rewardCoins && obj.rewardCoins > 0) {
        player.score += obj.rewardCoins * 25;
        FC.SaveSystem.data.totalCoins += obj.rewardCoins;
        FC.SaveSystem.save();
        FC.Achievements.evaluate();
      }
    },

    countActivatedSwitches(ids) {
      let count = 0;
      for (let i = 0; i < ids.length; i++) {
        const sw = this.switches.find((s) => s.id === ids[i]);
        if (sw && sw.activated) count += 1;
      }
      return count;
    },

    update(dt, player) {
      this.time += dt;
      const hitbox = player.getHitbox();
      // Slightly expanded touch box below carpet for landing on pressure plates
      const plateTouchBox = {
        x: hitbox.x,
        y: hitbox.y,
        width: hitbox.width,
        height: hitbox.height + 10
      };

      // Switches
      for (let i = 0; i < this.switches.length; i++) {
        const sw = this.switches[i];
        const canReTrigger = this.gates.some((g) => g.id === sw.gateId && g.timedDuration > 0 && !g.open);
        if (sw.activated && !canReTrigger) continue;

        if (FC.Physics.aabbCircleOverlap(hitbox, { x: sw.x, y: sw.y, radius: sw.radius + 6 })) {
          sw.activated = true;
          FC.AudioManager.playSwitch();
          FC.World.spawnBurst(sw.x, sw.y, SWITCH_COLORS[sw.kind] || '#7cf5a8', 14);
          FC.HUD.showNotice(sw.message, SWITCH_COLORS[sw.kind] || '#7cf5a8');
          this.triggerTarget(sw, player);
        }
      }

      // Pressure plates
      for (let i = 0; i < this.pressurePlates.length; i++) {
        const pp = this.pressurePlates[i];
        const overlapping = FC.Physics.aabbOverlap(plateTouchBox, {
          x: pp.x,
          y: pp.y - 8,
          width: pp.width,
          height: pp.height + 12
        });

        if (pp.permanent) {
          if (overlapping && !pp.active) {
            pp.active = true;
            FC.AudioManager.playSwitch();
            FC.HUD.showNotice(pp.message, '#6ef7a7');
            this.triggerTarget(pp, player);
          }
        } else {
          pp.active = overlapping;
          if (pp.active && !pp.wasActive) {
            FC.AudioManager.playSwitch();
            FC.HUD.showNotice(pp.message, '#6ef7a7');
          }
          pp.wasActive = pp.active;

          if (pp.gateId) {
            for (let j = 0; j < this.gates.length; j++) {
              if (this.gates[j].id === pp.gateId) {
                this.gates[j].open = pp.active;
              }
            }
          }
          if (pp.platformId) {
            for (let j = 0; j < FC.Obstacles.movingSolids.length; j++) {
              if (FC.Obstacles.movingSolids[j].id === pp.platformId) {
                FC.Obstacles.movingSolids[j].activated = pp.active;
              }
            }
          }
        }
      }

      // Secret platforms fade-in
      for (let i = 0; i < this.secretPlatforms.length; i++) {
        const sp = this.secretPlatforms[i];
        if (sp.revealed && sp.alpha < 1) {
          sp.alpha = Math.min(1, sp.alpha + dt * 2.2);
        }
      }

      // Gates + timed close + safe ejection
      let nearestPuzzle = null;
      let nearestDist = 440;

      for (let i = 0; i < this.gates.length; i++) {
        const g = this.gates[i];
        if (g.open && g.timedDuration > 0) {
          g.timerRemaining = Math.max(0, g.timerRemaining - dt);
          if (g.timerRemaining <= 0) {
            g.open = false;
            // Reset linked timed switch so player can retry
            for (let k = 0; k < this.switches.length; k++) {
              if (this.switches[k].gateId === g.id) this.switches[k].activated = false;
            }
          }
        }

        if (g.open && g.openProgress < 1) {
          g.openProgress = Math.min(1, g.openProgress + dt * 2.2);
        } else if (!g.open && g.openProgress > 0) {
          g.openProgress = Math.max(0, g.openProgress - dt * 1.8);
          // Safe ejection so closing timed gate never traps the player
          const gateBox = { x: g.x, y: g.y, width: g.width, height: g.height * (1 - g.openProgress) };
          if (FC.Physics.aabbOverlap(hitbox, gateBox)) {
            const centerPlayer = player.x + player.width * 0.5;
            const centerGate = g.x + g.width * 0.5;
            player.x = centerPlayer < centerGate ? g.x - player.width - 4 : g.x + g.width + 4;
          }
        }

        const dist = Math.abs(player.x - g.x);
        if (dist < nearestDist) {
          nearestDist = dist;
          if (g.requiredSwitches && g.requiredSwitches.length > 0) {
            const cnt = this.countActivatedSwitches(g.requiredSwitches);
            nearestPuzzle = {
              name: g.name,
              detail: 'Switches: ' + cnt + '/' + g.requiredSwitches.length + ' · ' + (g.open ? 'OPEN' : 'LOCKED')
            };
          } else if (g.timedDuration > 0) {
            nearestPuzzle = {
              name: g.name,
              detail: g.open ? 'Open: ' + g.timerRemaining.toFixed(1) + 's' : 'Timed Gate (Locked)'
            };
          } else {
            nearestPuzzle = {
              name: g.name,
              detail: g.open ? 'OPEN' : 'LOCKED'
            };
          }
        }
      }

      FC.HUD.updatePuzzleDisplay(nearestPuzzle);
    },

    getSolidGates() {
      const active = [];
      for (let i = 0; i < this.gates.length; i++) {
        const g = this.gates[i];
        if (g.openProgress < 0.85) {
          active.push({
            id: g.id,
            x: g.x,
            y: g.y,
            width: g.width,
            height: g.height * (1 - g.openProgress),
            label: g.name
          });
        }
      }
      for (let i = 0; i < this.secretPlatforms.length; i++) {
        const sp = this.secretPlatforms[i];
        if (sp.revealed) {
          active.push({
            id: sp.id,
            x: sp.x,
            y: sp.y,
            width: sp.width,
            height: sp.height,
            label: sp.label
          });
        }
      }
      return active;
    },

    render(ctx, cameraX, cameraY) {
      ctx.save();
      ctx.translate(-cameraX, -cameraY);

      // Secret platforms
      for (let i = 0; i < this.secretPlatforms.length; i++) {
        const sp = this.secretPlatforms[i];
        if (!sp.revealed) {
          // Subtle clue outline
          ctx.save();
          ctx.strokeStyle = 'rgba(199, 146, 255, 0.25)';
          ctx.setLineDash([6, 6]);
          ctx.strokeRect(sp.x, sp.y, sp.width, sp.height);
          ctx.setLineDash([]);
          ctx.restore();
          continue;
        }
        ctx.save();
        ctx.globalAlpha = sp.alpha;
        ctx.fillStyle = '#53358a';
        ctx.strokeStyle = '#d7b2ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(sp.x, sp.y, sp.width, sp.height, 8);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Pressure plates
      for (let i = 0; i < this.pressurePlates.length; i++) {
        const pp = this.pressurePlates[i];
        const depress = pp.active ? 5 : 0;
        ctx.fillStyle = pp.active ? '#6ef7a7' : '#ffd86b';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(pp.x, pp.y + depress, pp.width, pp.height - depress * 0.4, 4);
        ctx.fill();
        ctx.stroke();
      }

      // Switches
      for (let i = 0; i < this.switches.length; i++) {
        const sw = this.switches[i];
        const baseColor = SWITCH_COLORS[sw.kind] || '#5ce1e6';
        const color = sw.activated ? '#6ef7a7' : baseColor;
        ctx.save();
        ctx.translate(sw.x, sw.y);

        const glow = ctx.createRadialGradient(0, 0, 3, 0, 0, 28);
        glow.addColorStop(0, sw.activated ? 'rgba(110, 247, 167, 0.5)' : 'rgba(92, 225, 230, 0.4)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#252f5e';
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, sw.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, 0, sw.activated ? 9 : 6 + Math.sin(this.time * 5) * 1.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(sw.activated ? 'ACTIVE' : sw.kind.toUpperCase(), 0, -24);
        ctx.restore();
      }

      // Gates
      for (let i = 0; i < this.gates.length; i++) {
        const g = this.gates[i];
        const visibleH = g.height * (1 - g.openProgress);
        if (visibleH <= 2) {
          if (g.timedDuration > 0 && g.open) {
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffd86b';
            ctx.fillText(g.timerRemaining.toFixed(1) + 's', g.x + g.width * 0.5, g.y - 10);
          }
          continue;
        }

        const gateColor =
          g.theme === 'meadow'
            ? '#9be6ff'
            : g.theme === 'bridges'
            ? '#cfd8f0'
            : g.theme === 'storm'
            ? '#a970ff'
            : g.theme === 'palace'
            ? '#ffd86b'
            : '#5ce1e6';

        ctx.fillStyle = 'rgba(22, 30, 68, 0.86)';
        ctx.strokeStyle = gateColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(g.x, g.y, g.width, visibleH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 2;
        for (let py = g.y + 18; py < g.y + visibleH - 12; py += 24) {
          ctx.beginPath();
          ctx.moveTo(g.x + 6, py);
          ctx.lineTo(g.x + g.width - 6, py);
          ctx.stroke();
        }
      }

      ctx.restore();
    }
  };
})(window);
