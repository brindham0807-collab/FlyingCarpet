(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  FC.HUD = {
    els: {},
    lastScore: -1,
    lastLives: -1,
    lastHealth: -1,
    lastLivesVal: -1,
    lastStars: -1,
    lastPortalUnlocked: false,
    lastCheckpointIdx: -1,
    scorePopTimer: 0,
    noticeTimer: 0,
    tutorialTimer: 0,
    startGraceTimer: 0,
    idleTimer: 0,
    activeMoveTimer: 0,
    peekVitalsTimer: 0,
    peekCenterTimer: 0,
    noticeQueue: [],

    init() {
      this.els = {
        root: document.getElementById('hud'),
        levelNum: document.getElementById('hud-level-number'),
        levelName: document.getElementById('hud-level-name'),
        objective: document.getElementById('hud-objective-text'),
        windPanel: document.getElementById('hud-wind-panel'),
        windText: document.getElementById('hud-wind-text'),
        puzzlePanel: document.getElementById('hud-puzzle-panel'),
        puzzleTitle: document.getElementById('hud-puzzle-title'),
        puzzleDetail: document.getElementById('hud-puzzle-detail'),
        scoreWrap: document.getElementById('hud-score').parentElement,
        score: document.getElementById('hud-score'),
        stars: document.getElementById('hud-stars'),
        coins: document.getElementById('hud-coins'),
        timer: document.getElementById('hud-timer'),
        checkpointBadge: document.getElementById('hud-checkpoint'),
        progressFill: document.getElementById('hud-progress-fill'),
        progressMarker: document.getElementById('hud-progress-marker'),
        abilityBoost: document.getElementById('hud-ability-boost'),
        abilityShield: document.getElementById('hud-ability-shield'),
        touchBoost: document.getElementById('touch-boost'),
        touchBoostCd: document.getElementById('touch-boost-cd'),
        touchShield: document.getElementById('touch-shield'),
        touchShieldCd: document.getElementById('touch-shield-cd'),
        healthTrack: document.getElementById('hud-health-track'),
        healthFill: document.getElementById('hud-health-fill'),
        healthText: document.getElementById('hud-health-text'),
        energyTrack: document.getElementById('hud-energy-track'),
        energyFill: document.getElementById('hud-energy-fill'),
        energyText: document.getElementById('hud-energy-text'),
        lives: document.getElementById('hud-lives'),
        notice: document.getElementById('hud-notice'),
        introBanner: document.getElementById('level-intro-banner'),
        introTitle: document.getElementById('intro-title'),
        introDesc: document.getElementById('intro-desc'),
        tutorialBanner: document.getElementById('tutorial-banner'),
        tutorialText: document.getElementById('tutorial-text')
      };
    },

    setVisible(visible) {
      if (!this.els.root) return;
      this.els.root.classList.toggle('hidden', !visible);
      this.els.root.setAttribute('aria-hidden', String(!visible));
    },

    resetRun() {
      this.lastScore = -1;
      this.lastLives = -1;
      this.lastHealth = -1;
      this.lastLivesVal = -1;
      this.lastStars = -1;
      this.lastPortalUnlocked = false;
      this.lastCheckpointIdx = -1;
      this.scorePopTimer = 0;
      this.noticeTimer = 0;
      this.tutorialTimer = 0;
      this.startGraceTimer = 2.6;
      this.idleTimer = 0;
      this.activeMoveTimer = 0;
      this.peekVitalsTimer = 0;
      this.peekCenterTimer = 0;
      this.noticeQueue = [];
      if (this.els.root) {
        this.els.root.classList.remove('hud-immersed', 'hud-peek-vitals', 'hud-peek-center');
      }
      if (this.els.notice) this.els.notice.classList.add('hidden');
      this.updateWindDisplay(null);
      this.updatePuzzleDisplay(null);
    },

    showNotice(text, color) {
      if (!this.els.notice) return;
      if (text && (text.indexOf('energy') !== -1 || text.indexOf('Shield') !== -1 || text.indexOf('Respawned') !== -1)) {
        this.peekVitalsTimer = Math.max(this.peekVitalsTimer, 2.4);
      }
      if (this.noticeTimer > 0.25 && this.els.notice.textContent !== text) {
        if (this.noticeQueue.length < 4) {
          this.noticeQueue.push({ text, color });
        }
        return;
      }
      this.displayNoticeNow(text, color);
    },

    displayNoticeNow(text, color) {
      this.els.notice.textContent = text;
      this.els.notice.style.color = color || '#ffd86b';
      this.els.notice.style.borderColor = color || '#ffd86b';
      this.els.notice.classList.remove('hidden');
      this.noticeTimer = 2.0;
    },

    showIntro(title, desc) {
      if (!this.els.introBanner) return;
      this.els.introTitle.textContent = title;
      this.els.introDesc.textContent = desc;
      this.els.introBanner.classList.remove('hidden');
    },

    hideIntro() {
      if (!this.els.introBanner) return;
      this.els.introBanner.classList.add('hidden');
    },

    showTutorial(text) {
      if (!this.els.tutorialBanner) return;
      this.els.tutorialText.textContent = text;
      this.els.tutorialBanner.classList.remove('hidden');
      this.tutorialTimer = 4.8;
    },

    hideTutorial() {
      if (!this.els.tutorialBanner) return;
      this.els.tutorialBanner.classList.add('hidden');
      this.tutorialTimer = 0;
    },

    updateWindDisplay(windZone) {
      if (!this.els.windPanel) return;
      if (!windZone) {
        this.els.windPanel.classList.add('hidden');
        return;
      }
      this.els.windPanel.classList.remove('hidden');
      const arrows = [];
      if (windZone.forceX > 20) arrows.push('→');
      else if (windZone.forceX < -20) arrows.push('←');
      if (windZone.forceY < -20) arrows.push('↑');
      else if (windZone.forceY > 20) arrows.push('↓');
      this.els.windText.textContent = 'WIND: ' + arrows.join('') + ' ' + windZone.label;
    },

    updatePuzzleDisplay(puzzleInfo) {
      if (!this.els.puzzlePanel) return;
      if (!puzzleInfo) {
        this.els.puzzlePanel.classList.add('hidden');
        return;
      }
      this.els.puzzlePanel.classList.remove('hidden');
      this.els.puzzleTitle.textContent = puzzleInfo.name.toUpperCase();
      this.els.puzzleDetail.textContent = puzzleInfo.detail;
    },

    updateAbilitiesDisplay(levelInfo, player) {
      const ab = (levelInfo && levelInfo.abilities) || {};
      if (this.els.abilityBoost) {
        this.els.abilityBoost.classList.toggle('hidden', !ab.boost);
        if (ab.boost) {
          this.els.abilityBoost.classList.toggle('active', player.boostTimer > 0);
          this.els.abilityBoost.classList.toggle('cooldown', player.boostTimer <= 0 && player.boostCooldown > 0);
          this.els.abilityBoost.textContent =
            player.boostTimer > 0
              ? 'SHIFT · BOOST ACTIVE'
              : player.boostCooldown > 0
              ? 'SHIFT · BOOST (' + player.boostCooldown.toFixed(1) + 's)'
              : 'SHIFT · BOOST READY';
        }
      }
      if (this.els.touchBoost) {
        const onCd = player.boostTimer <= 0 && player.boostCooldown > 0;
        this.els.touchBoost.classList.toggle('hidden', !ab.boost);
        this.els.touchBoost.classList.toggle('active', player.boostTimer > 0);
        this.els.touchBoost.classList.toggle('cooldown', onCd);
        if (this.els.touchBoostCd) {
          this.els.touchBoostCd.textContent = onCd ? Math.ceil(player.boostCooldown) + 's' : '';
        }
      }

      if (this.els.abilityShield) {
        this.els.abilityShield.classList.toggle('hidden', !ab.shield);
        if (ab.shield) {
          this.els.abilityShield.classList.toggle('active', player.shieldTimer > 0);
          this.els.abilityShield.classList.toggle('cooldown', player.shieldTimer <= 0 && player.shieldCooldown > 0);
          this.els.abilityShield.textContent =
            player.shieldTimer > 0
              ? 'SPACE · SHIELD ACTIVE'
              : player.shieldCooldown > 0
              ? 'SPACE · SHIELD (' + player.shieldCooldown.toFixed(1) + 's)'
              : 'SPACE · SHIELD READY';
        }
      }
      if (this.els.touchShield) {
        const onCd = player.shieldTimer <= 0 && player.shieldCooldown > 0;
        this.els.touchShield.classList.toggle('hidden', !ab.shield);
        this.els.touchShield.classList.toggle('active', player.shieldTimer > 0);
        this.els.touchShield.classList.toggle('cooldown', onCd);
        if (this.els.touchShieldCd) {
          this.els.touchShieldCd.textContent = onCd ? Math.ceil(player.shieldCooldown) + 's' : '';
        }
      }
    },

    updateLevelDisplay(levelInfo) {
      if (!levelInfo) return;
      this.els.levelNum.textContent = 'LEVEL ' + levelInfo.id;
      this.els.levelName.textContent = levelInfo.name.toUpperCase();
    },

    updateObjectiveDisplay(text) {
      this.els.objective.textContent = text;
    },

    updateScoreDisplay(score, dt) {
      if (score !== this.lastScore) {
        if (this.lastScore !== -1 && score > this.lastScore) {
          this.scorePopTimer = 0.22;
        }
        this.lastScore = score;
        this.els.score.textContent = String(score);
      }
      if (this.scorePopTimer > 0) {
        this.scorePopTimer = Math.max(0, this.scorePopTimer - (dt || 0));
        this.els.scoreWrap.classList.add('pop');
      } else {
        this.els.scoreWrap.classList.remove('pop');
      }
    },

    updateHealthDisplay(health, maxHealth) {
      const pct = Math.max(0, Math.min(100, (health / Math.max(1, maxHealth)) * 100));
      this.els.healthFill.style.width = pct.toFixed(1) + '%';
      this.els.healthText.textContent = Math.ceil(health) + '/' + maxHealth;
      this.els.healthTrack.classList.toggle('low', pct > 25 && pct <= 50);
      this.els.healthTrack.classList.toggle('critical', pct <= 25);
    },

    updateEnergyDisplay(energy, maxEnergy) {
      const pct = Math.max(0, Math.min(100, (energy / Math.max(1, maxEnergy)) * 100));
      this.els.energyFill.style.width = pct.toFixed(1) + '%';
      this.els.energyText.textContent = Math.ceil(energy) + '/' + maxEnergy;
      this.els.energyTrack.classList.toggle('low-energy', pct <= 20);
    },

    updateLivesDisplay(lives, maxLives) {
      if (lives === this.lastLives && this.els.lives.childElementCount === maxLives) {
        return;
      }
      this.lastLives = lives;
      this.els.lives.innerHTML = '';
      for (let i = 0; i < maxLives; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart-icon' + (i >= lives ? ' lost' : '');
        heart.textContent = '♥';
        heart.setAttribute('aria-hidden', 'true');
        this.els.lives.appendChild(heart);
      }
    },

    updateTimerDisplay(elapsedSeconds) {
      const total = Math.max(0, Math.floor(elapsedSeconds));
      const mins = String(Math.floor(total / 60)).padStart(2, '0');
      const secs = String(total % 60).padStart(2, '0');
      this.els.timer.textContent = mins + ':' + secs;
    },

    updateCollectibleDisplay(starsCollected, totalStars, coinsCollected) {
      this.els.stars.textContent = starsCollected + ' / ' + totalStars;
      if (this.els.coins) {
        this.els.coins.textContent = String(coinsCollected || 0);
      }
    },

    updateCheckpointDisplay(cp) {
      if (!this.els.checkpointBadge) return;
      this.els.checkpointBadge.textContent = cp ? 'CP ' + cp.index : 'START';
    },

    updateProgressDisplay(progressRatio) {
      const pct = Math.max(0, Math.min(100, (progressRatio || 0) * 100));
      this.els.progressFill.style.width = pct.toFixed(1) + '%';
      this.els.progressMarker.style.left = pct.toFixed(1) + '%';
    },

    updateHUD(game, dt) {
      const p = FC.Player;
      if (this.tutorialTimer > 0) {
        this.tutorialTimer = Math.max(0, this.tutorialTimer - (dt || 0));
        if (this.tutorialTimer <= 0) {
          this.hideTutorial();
        }
      }
      if (this.noticeTimer > 0) {
        this.noticeTimer = Math.max(0, this.noticeTimer - (dt || 0));
        if (this.noticeTimer <= 0) {
          if (this.noticeQueue.length > 0) {
            const next = this.noticeQueue.shift();
            this.displayNoticeNow(next.text, next.color);
          } else if (this.els.notice) {
            this.els.notice.classList.add('hidden');
          }
        }
      }

      this.updateLevelDisplay(game.currentLevelInfo);
      this.updateObjectiveDisplay(game.currentObjective);
      this.updateScoreDisplay(p.score, dt);
      this.updateHealthDisplay(p.health, p.maxHealth);
      this.updateEnergyDisplay(p.energy, p.maxEnergy);
      this.updateLivesDisplay(p.lives, p.maxLives);
      this.updateTimerDisplay(game.elapsedTime);
      this.updateCollectibleDisplay(game.starsCollected, game.currentLevelInfo.totalStars, game.runCoins);
      this.updateCheckpointDisplay(game.activeCheckpoint);
      this.updateProgressDisplay(game.routeProgress);
      this.updateAbilitiesDisplay(game.currentLevelInfo, p);
      this.updateImmersionState(game, dt || 0);
    },

    updateImmersionState(game, dt) {
      if (!this.els.root) return;
      if (game.state !== FC.STATES.PLAYING) {
        this.els.root.classList.remove('hud-immersed', 'hud-peek-vitals', 'hud-peek-center');
        return;
      }

      const p = FC.Player;
      const mv = FC.Input ? FC.Input.getMoveVector() : { dx: 0, dy: 0 };
      const isJoystickHeld = Boolean(FC.Input && FC.Input.joystickPointerId !== null);
      const isUsingControls = isJoystickHeld || Math.abs(mv.dx) > 0.02 || Math.abs(mv.dy) > 0.02;

      if (this.startGraceTimer > 0) {
        this.startGraceTimer = Math.max(0, this.startGraceTimer - dt);
      }

      if (isUsingControls) {
        this.idleTimer = 0;
        this.activeMoveTimer += dt;
        if (this.activeMoveTimer > 0.45) {
          this.startGraceTimer = 0;
        }
      } else {
        this.activeMoveTimer = 0;
        this.idleTimer += dt;
      }

      if ((this.lastHealth !== -1 && p.health < this.lastHealth) || (this.lastLivesVal !== -1 && p.lives < this.lastLivesVal)) {
        this.peekVitalsTimer = 2.8;
      }
      this.lastHealth = p.health;
      this.lastLivesVal = p.lives;
      if (p.health <= p.maxHealth * 0.3) {
        this.peekVitalsTimer = Math.max(this.peekVitalsTimer, 0.4);
      }

      if (this.lastStars !== -1 && game.starsCollected > this.lastStars) {
        this.peekCenterTimer = 2.2;
      }
      this.lastStars = game.starsCollected;

      const portalOpen = Boolean(FC.Entities && FC.Entities.portal && FC.Entities.portal.unlocked);
      if (portalOpen && !this.lastPortalUnlocked) {
        this.peekCenterTimer = 2.6;
      }
      this.lastPortalUnlocked = portalOpen;

      const cpIdx = game.activeCheckpoint ? game.activeCheckpoint.index : 0;
      if (this.lastCheckpointIdx !== -1 && cpIdx > this.lastCheckpointIdx) {
        this.peekCenterTimer = 2.2;
      }
      this.lastCheckpointIdx = cpIdx;

      if (this.peekVitalsTimer > 0) this.peekVitalsTimer = Math.max(0, this.peekVitalsTimer - dt);
      if (this.peekCenterTimer > 0) this.peekCenterTimer = Math.max(0, this.peekCenterTimer - dt);

      const shouldShowFull = this.startGraceTimer > 0 || (!isUsingControls && this.idleTimer >= 0.85);
      this.els.root.classList.toggle('hud-immersed', !shouldShowFull);
      this.els.root.classList.toggle('hud-peek-vitals', !shouldShowFull && this.peekVitalsTimer > 0);
      this.els.root.classList.toggle('hud-peek-center', !shouldShowFull && this.peekCenterTimer > 0);
    },

    renderDebugOverlay(ctx, player, world) {
      ctx.save();
      ctx.translate(-world.cameraX, -world.cameraY);

      const hb = player.getHitbox();
      ctx.strokeStyle = '#00ff99';
      ctx.lineWidth = 2;
      ctx.strokeRect(hb.x, hb.y, hb.width, hb.height);

      const solids = FC.Obstacles.getAllSolids();
      ctx.strokeStyle = '#4dd2ff';
      for (let i = 0; i < solids.length; i++) {
        const s = solids[i];
        ctx.strokeRect(s.x, s.y, s.width, s.height);
      }

      ctx.strokeStyle = '#ff4d6d';
      for (let i = 0; i < FC.Obstacles.hazards.length; i++) {
        const hz = FC.Obstacles.hazards[i];
        ctx.beginPath();
        ctx.arc(hz.x, hz.y, hz.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      const cx = player.x + player.width * 0.5;
      const cy = player.y + player.height * 0.5;
      ctx.strokeStyle = '#ffd86b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + player.vx * 0.25, cy + player.vy * 0.25);
      ctx.stroke();

      ctx.restore();

      ctx.save();
      ctx.fillStyle = 'rgba(8, 12, 30, 0.78)';
      ctx.strokeStyle = 'rgba(0, 255, 153, 0.55)';
      ctx.lineWidth = 1;
      ctx.fillRect(14, world.viewHeight - 108, 320, 74);
      ctx.strokeRect(14, world.viewHeight - 108, 320, 74);

      ctx.fillStyle = '#9effd6';
      ctx.font = '12px monospace';
      ctx.fillText('DEBUG MODE (F3)', 24, world.viewHeight - 88);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(
        'Speed: ' + Math.round(player.speed) + ' px/s | Pos: (' + Math.round(player.x) + ', ' + Math.round(player.y) + ')',
        24,
        world.viewHeight - 68
      );
      ctx.fillText('Last Collision: ' + world.lastCollisionInfo, 24, world.viewHeight - 48);
      ctx.restore();
    }
  };
})(window);
