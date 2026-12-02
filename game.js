(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  FC.Game = {
    canvas: null,
    ctx: null,
    fpsEl: null,
    state: FC.STATES.MENU,
    currentLevelId: 1,
    currentLevelInfo: FC.LEVEL_CATALOG[0],
    currentLevelData: null,
    currentObjective: 'Collect magical stars and reach the portal.',
    elapsedTime: 0,
    starsCollected: 0,
    runCoins: 0,
    runChests: 0,
    activeCheckpoint: null,
    routeProgress: 0,
    introTimer: 0,
    victoryCinematicTimer: 0,
    shownTutorialIdx: -1,
    tutorialDismissed: false,
    lastFrameTime: 0,
    fpsAccumulator: 0,
    fpsFrames: 0,

    init() {
      this.canvas = document.getElementById('game-canvas');
      this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
      this.fpsEl = document.getElementById('fps-counter');

      if (!this.canvas || !this.ctx) {
        console.error('[Game] Canvas or 2D context failed to initialize.');
        return;
      }

      FC.SaveSystem.load();
      FC.AudioManager.init();
      FC.HUD.init();
      FC.UI.init(this);

      this.handleResize();
      FC.World.init(FC.World.viewWidth, FC.World.viewHeight);
      FC.Player.reset(160, FC.World.viewHeight * 0.5 - FC.Player.height * 0.5);
      FC.Player.onLifeLost = () => this.handleLifeLost();

      FC.Input.init({
        onTogglePause: () => this.togglePause(),
        onToggleDebug: () => {},
        onDismissBanner: () => this.dismissIntro(),
        onActivateBoost: () => {
          if (this.state === FC.STATES.PLAYING) {
            FC.Player.activateBoost(this.currentLevelInfo);
          }
        },
        onActivateShield: () => {
          if (this.state === FC.STATES.PLAYING) {
            FC.Player.activateShield(this.currentLevelInfo);
          }
        }
      });

      global.addEventListener('resize', () => this.handleResize());
      global.addEventListener('orientationchange', () => {
        setTimeout(() => this.handleResize(), 80);
      });
      if (global.visualViewport) {
        global.visualViewport.addEventListener('resize', () => this.handleResize());
      }

      this.setState(FC.STATES.MENU);
      this.lastFrameTime = performance.now();
      requestAnimationFrame((ts) => this.loop(ts));
      this.runBootLoader();
    },

    runBootLoader() {
      const loader = document.getElementById('app-loader');
      if (!loader) return;
      const fill = document.getElementById('loader-fill');
      const status = document.getElementById('loader-status');

      const setProgress = (pct, msg) => {
        if (fill) fill.style.width = pct + '%';
        if (status && msg) status.textContent = msg;
      };

      setProgress(24, 'Summoning Sky Realms…');
      setTimeout(() => setProgress(48, 'Waking Magic Winds…'), 700);
      setTimeout(() => setProgress(76, 'Preparing Floating Realms…'), 1550);
      setTimeout(() => setProgress(94, 'Charging Crystal Energy…'), 2350);
      setTimeout(() => setProgress(100, 'Ready for Flight!'), 2850);
      setTimeout(() => {
        loader.classList.add('is-done');
        loader.setAttribute('aria-hidden', 'true');
        setTimeout(() => loader.classList.add('is-gone'), 460);
      }, 3050);
    },

    handleResize() {
      const isVirtualLs = document.body.classList.contains('virtual-landscape');
      const w = Math.max(320, isVirtualLs ? global.innerHeight : global.innerWidth);
      const h = Math.max(240, isVirtualLs ? global.innerWidth : global.innerHeight);
      const dpr = Math.min(global.devicePixelRatio || 1, 2);

      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);

      const vh = w >= h
        ? FC.GAME_INFO.virtualHeight
        : Math.min(1280, Math.round(FC.GAME_INFO.minVirtualWidth * (h / w)));
      const vw = w >= h
        ? Math.max(
            FC.GAME_INFO.minVirtualWidth,
            Math.min(FC.GAME_INFO.maxVirtualWidth, Math.round(vh * (w / h)))
          )
        : FC.GAME_INFO.minVirtualWidth;

      this.scaleX = (w * dpr) / vw;
      this.scaleY = (h * dpr) / vh;

      FC.World.resize(vw, vh);
      FC.Physics.clampToBounds(FC.Player, FC.World.worldWidth, FC.World.worldHeight);
      if (FC.UI && FC.UI.updateOrientationPrompt) {
        FC.UI.updateOrientationPrompt();
      }
    },

    setState(newState) {
      this.state = newState;
      if (newState !== FC.STATES.PLAYING) {
        FC.Input.clear();
      }
      if (newState === FC.STATES.MENU || newState === FC.STATES.LEVEL_SELECT) {
        if (newState === FC.STATES.MENU) {
          FC.World.theme = 'meadow';
          FC.World.worldWidth = FC.World.viewWidth;
          FC.World.cameraX = 0;
        }
        FC.HUD.hideIntro();
        FC.HUD.hideTutorial();
        FC.AudioManager.stopMusic();
      } else if (newState === FC.STATES.PAUSED || newState === FC.STATES.SETTINGS) {
        FC.AudioManager.pauseMusic(true);
      } else if (newState === FC.STATES.PLAYING) {
        FC.AudioManager.pauseMusic(false);
      }

      FC.UI.syncScreens(newState);
      if (newState === FC.STATES.PLAYING || newState === FC.STATES.PAUSED) {
        FC.HUD.updateHUD(this, 0);
      }
    },

    startLevel(levelId) {
      const info = FC.LEVEL_CATALOG.find((l) => l.id === levelId) || FC.LEVEL_CATALOG[0];
      this.currentLevelId = info.id;
      this.currentLevelInfo = info;
      this.currentLevelData = FC.Levels.get(info.id);
      this.restartLevel();
    },

    restartLevel() {
      const data = this.currentLevelData || FC.Levels.get(this.currentLevelId);
      this.currentLevelData = data;
      this.elapsedTime = 0;
      this.starsCollected = 0;
      this.runCoins = 0;
      this.runChests = 0;
      this.activeCheckpoint = null;
      this.routeProgress = 0;
      this.shownTutorialIdx = -1;
      this.tutorialDismissed = false;
      this.currentObjective = data.objective;
      FC.Achievements.resetSession();
      FC.HUD.resetRun();

      FC.World.loadLevel(data);
      FC.Entities.load(data);
      FC.Puzzles.load(data);
      FC.Obstacles.load(data);

      FC.Player.reset(data.spawn.x, data.spawn.y);
      FC.World.updateCamera(FC.Player);

      if (data.intro) {
        FC.HUD.showIntro(data.intro.title, data.intro.text);
        this.introTimer = 4.5;
      } else {
        FC.HUD.hideIntro();
        this.introTimer = 0;
      }

      FC.HUD.hideTutorial();
      FC.AudioManager.unlock();
      FC.AudioManager.startMusic(data.theme || 'meadow');
      this.setState(FC.STATES.PLAYING);
      FC.HUD.updateHUD(this, 0);
    },

    setActiveCheckpoint(cp) {
      this.activeCheckpoint = { index: cp.index, x: cp.respawnX, y: cp.respawnY };
    },

    handleLifeLost() {
      const data = this.currentLevelData || FC.Levels.get(this.currentLevelId);
      const target = this.activeCheckpoint || { x: data.spawn.x, y: data.spawn.y };
      FC.Player.respawnAt(target.x, target.y);
      FC.World.updateCamera(FC.Player);
      FC.HUD.showNotice(
        this.activeCheckpoint ? 'Respawned at Checkpoint ' + this.activeCheckpoint.index + '!' : 'Respawned at Start!',
        '#7cf5e8'
      );
    },

    dismissIntro() {
      this.introTimer = 0;
      FC.HUD.hideIntro();
    },

    dismissTutorial() {
      this.tutorialDismissed = true;
      FC.HUD.hideTutorial();
    },

    togglePause() {
      if (this.state === FC.STATES.PLAYING) {
        this.setState(FC.STATES.PAUSED);
      } else if (this.state === FC.STATES.PAUSED) {
        this.setState(FC.STATES.PLAYING);
      }
    },

    handlePortalReached() {
      FC.SaveSystem.completeLevel(
        this.currentLevelId,
        this.starsCollected,
        FC.Player.score,
        this.elapsedTime,
        FC.Player.tookDamageThisLevel,
        this.currentLevelInfo.targetTime
      );
      FC.Achievements.evaluate();
      FC.HUD.hideIntro();
      FC.HUD.hideTutorial();
      FC.AudioManager.stopMusic();

      if (this.currentLevelId === 5) {
        FC.World.theme = 'palace';
        FC.World.worldWidth = FC.World.viewWidth;
        FC.World.cameraX = 0;
        FC.World.cameraY = 0;
        FC.World.particles = [];
        FC.Player.x = FC.World.viewWidth * 0.18;
        FC.Player.y = FC.World.viewHeight * 0.62;
        FC.Player.invulnTimer = 0;
        FC.Player.damageFlashTimer = 0;
        this.victoryCinematicTimer = 2.0;
        FC.AudioManager.playVictory();
        FC.UI.populateVictory(this);
        this.setState(FC.STATES.VICTORY);
        if (FC.UI.screens.VICTORY) {
          FC.UI.screens.VICTORY.classList.remove('active');
          FC.UI.screens.VICTORY.classList.add('hidden');
        }
      } else {
        FC.UI.populateLevelComplete(this);
        this.setState(FC.STATES.LEVEL_COMPLETE);
      }
    },

    updateTutorials() {
      if (this.tutorialDismissed || !this.currentLevelData || !this.currentLevelData.tutorials) return;
      const tuts = this.currentLevelData.tutorials;
      let matchIdx = -1;
      for (let i = 0; i < tuts.length; i++) {
        if (FC.Player.x >= tuts[i].minX) {
          matchIdx = i;
        }
      }
      if (matchIdx > this.shownTutorialIdx) {
        this.shownTutorialIdx = matchIdx;
        FC.HUD.showTutorial(tuts[matchIdx].text);
      }
    },

    update(dt) {
      const orientationPaused = FC.UI && FC.UI.isOrientationBlocked ? FC.UI.isOrientationBlocked() : false;
      const isPaused = this.state === FC.STATES.PAUSED || this.state === FC.STATES.SETTINGS || orientationPaused;
      FC.World.updateBackground(dt, isPaused);

      if (
        this.state === FC.STATES.MENU ||
        this.state === FC.STATES.LEVEL_SELECT ||
        this.state === FC.STATES.INSTRUCTIONS ||
        this.state === FC.STATES.ACHIEVEMENTS ||
        (this.state === FC.STATES.SETTINGS && FC.UI.settingsReturnState === FC.STATES.MENU)
      ) {
        FC.Player.animTime += dt;
        const t = FC.Player.animTime;
        const ampX = Math.min(145, FC.World.viewWidth * 0.24);
        const figureX = FC.World.viewWidth * 0.5 - FC.Player.width * 0.5 + Math.sin(t * 0.72) * ampX;
        const figureY = FC.World.viewHeight * (FC.World.viewHeight > FC.World.viewWidth ? 0.51 : 0.52) + Math.sin(t * 1.44) * 24;
        const vxApprox = Math.cos(t * 0.72) * ampX * 0.72;
        const vyApprox = Math.cos(t * 1.44) * 35;

        FC.Player.x = figureX;
        FC.Player.y = figureY;
        FC.Player.floatOffset = Math.sin(t * 3.1) * 5;
        FC.Player.tilt = (vxApprox / 390) * 0.24 + (vyApprox / 390) * 0.1;

        FC.Player.trailTimer += dt;
        if (FC.Player.trailTimer >= 0.025) {
          FC.Player.trailTimer = 0;
          const tailX = figureX + (vxApprox < 0 ? FC.Player.width - 8 : 8);
          const tailY = figureY + FC.Player.height * 0.55 + FC.Player.floatOffset;
          FC.World.spawnParticle(
            tailX,
            tailY + (Math.random() - 0.5) * 8,
            -vxApprox * 0.35 + (Math.random() - 0.5) * 24,
            -vyApprox * 0.25 + (Math.random() - 0.5) * 18,
            2.4 + Math.random() * 1.8,
            0.68,
            Math.random() > 0.38 ? '#ffd86b' : '#7ae7ff'
          );
        }
        return;
      }

      if (this.state === FC.STATES.VICTORY) {
        FC.Player.animTime += dt;
        FC.Player.floatOffset = Math.sin(FC.Player.animTime * 3) * 6;
        if (this.victoryCinematicTimer > 0) {
          this.victoryCinematicTimer = Math.max(0, this.victoryCinematicTimer - dt);
          const targetX = FC.World.viewWidth * 0.68;
          const targetY = FC.World.viewHeight * 0.32;
          FC.Player.x += (targetX - FC.Player.x) * Math.min(1, dt * 1.9);
          FC.Player.y += (targetY - FC.Player.y) * Math.min(1, dt * 1.9);
          FC.Player.tilt = -0.14;
          FC.World.spawnParticle(
            FC.Player.x,
            FC.Player.y + FC.Player.height * 0.5 + FC.Player.floatOffset,
            -70,
            (Math.random() - 0.5) * 24,
            3.2,
            0.55,
            '#ffd86b'
          );
          if (this.victoryCinematicTimer <= 0 && FC.UI.screens.VICTORY) {
            FC.UI.screens.VICTORY.classList.add('active');
            FC.UI.screens.VICTORY.classList.remove('hidden');
          }
        }
        if (Math.random() < 0.16) {
          FC.World.spawnBurst(
            Math.random() * FC.World.viewWidth,
            80 + Math.random() * 260,
            Math.random() > 0.5 ? '#ffd86b' : '#7cf5e8',
            12
          );
        }
        return;
      }

      if (this.state !== FC.STATES.PLAYING || orientationPaused) {
        return;
      }

      if (this.introTimer > 0) {
        this.introTimer -= dt;
        const mv = FC.Input.getMoveVector();
        if (this.introTimer <= 0 || Math.abs(mv.dx) > 0.1 || Math.abs(mv.dy) > 0.1) {
          this.dismissIntro();
        }
      }

      this.elapsedTime += dt;

      const moveVec = FC.Input.getMoveVector();
      FC.Obstacles.update(dt, FC.Player);
      FC.Puzzles.update(dt, FC.Player);
      FC.Player.update(dt, moveVec, FC.World);
      FC.Entities.update(dt, FC.Player, this);
      FC.World.updateCamera(FC.Player);

      if (FC.Entities.portal && this.currentLevelData) {
        const startX = this.currentLevelData.spawn.x;
        const endX = Math.max(startX + 100, FC.Entities.portal.x);
        this.routeProgress = Math.max(0, Math.min(1, (FC.Player.x - startX) / (endX - startX)));
        this.currentObjective = FC.Entities.portal.unlocked
          ? 'Portal Activated — Fly in!'
          : 'Collect ' + this.starsCollected + '/' + FC.Entities.portal.requiredStars + ' ★ to open portal';
      }

      this.updateTutorials();

      if (FC.Player.lives <= 0) {
        FC.HUD.hideIntro();
        FC.HUD.hideTutorial();
        FC.AudioManager.stopMusic();
        FC.AudioManager.playGameOver();
        FC.UI.populateGameOver(this);
        this.setState(FC.STATES.GAME_OVER);
        return;
      }

      FC.HUD.updateHUD(this, dt);
    },

    render() {
      const ctx = this.ctx;
      ctx.setTransform(this.scaleX, 0, 0, this.scaleY, 0, 0);
      ctx.clearRect(0, 0, FC.World.viewWidth, FC.World.viewHeight);

      const isMenuFamily =
        this.state === FC.STATES.MENU ||
        this.state === FC.STATES.LEVEL_SELECT ||
        this.state === FC.STATES.INSTRUCTIONS ||
        this.state === FC.STATES.ACHIEVEMENTS ||
        (this.state === FC.STATES.SETTINGS && FC.UI.settingsReturnState === FC.STATES.MENU);

      FC.World.renderBackground(ctx, isMenuFamily || this.state === FC.STATES.VICTORY);

      if (isMenuFamily) {
        FC.World.renderParticles(ctx);
        FC.Player.render(ctx, 0, 0);
        return;
      }

      if (this.state === FC.STATES.VICTORY) {
        FC.World.renderParticles(ctx);
        FC.Player.render(ctx, 0, 0);
        return;
      }

      FC.Obstacles.render(ctx, FC.World.cameraX, FC.World.cameraY, FC.World.theme);
      FC.Puzzles.render(ctx, FC.World.cameraX, FC.World.cameraY);
      FC.Entities.render(ctx, FC.World.cameraX, FC.World.cameraY);
      FC.World.renderParticles(ctx);
      FC.Player.render(ctx, FC.World.cameraX, FC.World.cameraY);

      if (FC.Input.debugMode) {
        FC.HUD.renderDebugOverlay(ctx, FC.Player, FC.World);
      }
    },

    loop(now) {
      const rawDt = (now - this.lastFrameTime) / 1000;
      this.lastFrameTime = now;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);

      this.fpsAccumulator += rawDt;
      this.fpsFrames += 1;
      if (this.fpsAccumulator >= 0.4 && this.fpsEl) {
        const fps = Math.round(this.fpsFrames / this.fpsAccumulator);
        this.fpsEl.textContent = 'FPS: ' + fps;
        this.fpsAccumulator = 0;
        this.fpsFrames = 0;
      }

      this.update(dt);
      this.render();
      requestAnimationFrame((ts) => this.loop(ts));
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    FC.Game.init();
  });
})(window);
