(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  function formatSeconds(sec) {
    const total = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(total / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return m + ':' + s;
  }

  function computeMedal(stars, totalStars, tookDamage) {
    if (stars >= totalStars && !tookDamage) return 'PLATINUM MEDAL';
    if (stars >= totalStars) return 'GOLD MEDAL';
    if (stars >= Math.ceil(totalStars * 0.75)) return 'SILVER MEDAL';
    return 'BRONZE MEDAL';
  }

  FC.UI = {
    screens: {},
    buttons: {},
    levelGrid: null,
    achGrid: null,
    rotateOverlay: null,
    rotateHint: null,
    settingsReturnState: FC.STATES.MENU,
    achievementsReturnState: FC.STATES.MENU,

    init(game) {
      this.game = game;
      this.screens = {
        MENU: document.getElementById('screen-menu'),
        LEVEL_SELECT: document.getElementById('screen-level-select'),
        INSTRUCTIONS: document.getElementById('screen-instructions'),
        ACHIEVEMENTS: document.getElementById('screen-achievements'),
        SETTINGS: document.getElementById('screen-settings'),
        PAUSED: document.getElementById('screen-pause'),
        LEVEL_COMPLETE: document.getElementById('screen-level-complete'),
        GAME_OVER: document.getElementById('screen-game-over'),
        VICTORY: document.getElementById('screen-victory')
      };
      this.levelGrid = document.getElementById('level-cards-grid');
      this.achGrid = document.getElementById('achievements-grid');
      this.rotateOverlay = document.getElementById('rotate-overlay');
      this.rotateHint = document.getElementById('rotate-lock-hint');

      this.buttons = {
        play: document.getElementById('btn-play'),
        levelSelect: document.getElementById('btn-level-select'),
        achievements: document.getElementById('btn-achievements'),
        instructions: document.getElementById('btn-instructions'),
        settings: document.getElementById('btn-settings'),
        sound: document.getElementById('btn-sound'),
        levelsBack: document.getElementById('btn-levels-back'),
        instructionsBack: document.getElementById('btn-instructions-back'),
        achievementsBack: document.getElementById('btn-achievements-back'),
        settingsBack: document.getElementById('btn-settings-back'),
        hudPause: document.getElementById('btn-hud-pause'),
        hudRestart: document.getElementById('btn-hud-restart'),
        introDismiss: document.getElementById('btn-intro-dismiss'),
        tutorialDismiss: document.getElementById('btn-tutorial-dismiss'),
        resume: document.getElementById('btn-resume'),
        pauseRestart: document.getElementById('btn-pause-restart'),
        pauseConfirmYes: document.getElementById('btn-restart-confirm-yes'),
        pauseConfirmNo: document.getElementById('btn-restart-confirm-no'),
        pauseSettings: document.getElementById('btn-pause-settings'),
        pauseLevels: document.getElementById('btn-pause-levels'),
        pauseMenu: document.getElementById('btn-pause-menu'),
        completeNext: document.getElementById('btn-complete-next'),
        completeReplay: document.getElementById('btn-complete-replay'),
        completeMenu: document.getElementById('btn-complete-menu'),
        gameoverRetry: document.getElementById('btn-gameover-retry'),
        gameoverMenu: document.getElementById('btn-gameover-menu'),
        victoryAgain: document.getElementById('btn-victory-again'),
        victoryLevels: document.getElementById('btn-victory-levels'),
        victoryAchievements: document.getElementById('btn-victory-achievements'),
        victoryMenu: document.getElementById('btn-victory-menu'),
        musicVol: document.getElementById('slider-music-vol'),
        sfxVol: document.getElementById('slider-sfx-vol'),
        musicVolLabel: document.getElementById('label-music-vol'),
        sfxVolLabel: document.getElementById('label-sfx-vol'),
        toggleMusic: document.getElementById('btn-toggle-music'),
        toggleSfx: document.getElementById('btn-toggle-sfx'),
        toggleFullscreen: document.getElementById('btn-toggle-fullscreen'),
        resetSave: document.getElementById('btn-reset-save'),
        resetSaveYes: document.getElementById('btn-reset-save-yes'),
        resetSaveNo: document.getElementById('btn-reset-save-no'),
        lockLandscape: document.getElementById('btn-lock-landscape')
      };

      this.bindEvents();
      this.syncSettingsControls();
      this.updateSoundButton();
      this.updateMenuCoins();
      this.renderLevelCards();
      this.renderAchievements();
    },

    bindEvents() {
      const bindClick = (el, handler) => {
        if (!el) return;
        el.addEventListener('click', () => {
          FC.AudioManager.playClick();
          handler();
        });
      };

      bindClick(this.buttons.play, () => this.game.startLevel(FC.SaveSystem.data.highestUnlockedLevel || 1));
      bindClick(this.buttons.levelSelect, () => {
        this.renderLevelCards();
        this.game.setState(FC.STATES.LEVEL_SELECT);
      });
      bindClick(this.buttons.achievements, () => {
        this.achievementsReturnState = FC.STATES.MENU;
        this.renderAchievements();
        this.game.setState(FC.STATES.ACHIEVEMENTS);
      });
      bindClick(this.buttons.instructions, () => this.game.setState(FC.STATES.INSTRUCTIONS));
      bindClick(this.buttons.settings, () => this.openSettings(FC.STATES.MENU));

      if (this.buttons.sound) {
        this.buttons.sound.addEventListener('click', () => {
          FC.AudioManager.toggle();
          this.updateSoundButton();
          this.syncSettingsControls();
        });
      }

      bindClick(this.buttons.levelsBack, () => this.game.setState(FC.STATES.MENU));
      bindClick(this.buttons.instructionsBack, () => this.game.setState(FC.STATES.MENU));
      bindClick(this.buttons.achievementsBack, () => this.game.setState(this.achievementsReturnState));
      bindClick(this.buttons.settingsBack, () => this.game.setState(this.settingsReturnState));

      bindClick(this.buttons.hudPause, () => this.game.togglePause());
      bindClick(this.buttons.hudRestart, () => {
        this.game.setState(FC.STATES.PAUSED);
        this.toggleRestartConfirm(true);
      });
      bindClick(this.buttons.introDismiss, () => this.game.dismissIntro());
      bindClick(this.buttons.tutorialDismiss, () => this.game.dismissTutorial());

      bindClick(this.buttons.resume, () => this.game.setState(FC.STATES.PLAYING));
      bindClick(this.buttons.pauseRestart, () => this.toggleRestartConfirm(true));
      bindClick(this.buttons.pauseConfirmNo, () => this.toggleRestartConfirm(false));
      bindClick(this.buttons.pauseConfirmYes, () => {
        this.toggleRestartConfirm(false);
        this.game.restartLevel();
      });
      bindClick(this.buttons.pauseSettings, () => this.openSettings(FC.STATES.PAUSED));
      bindClick(this.buttons.pauseLevels, () => {
        this.renderLevelCards();
        this.game.setState(FC.STATES.LEVEL_SELECT);
      });
      bindClick(this.buttons.pauseMenu, () => this.game.setState(FC.STATES.MENU));

      bindClick(this.buttons.completeNext, () => {
        const nextId = Math.min(5, this.game.currentLevelId + 1);
        this.game.startLevel(nextId);
      });
      bindClick(this.buttons.completeReplay, () => this.game.restartLevel());
      bindClick(this.buttons.completeMenu, () => this.game.setState(FC.STATES.MENU));

      bindClick(this.buttons.gameoverRetry, () => this.game.restartLevel());
      bindClick(this.buttons.gameoverMenu, () => this.game.setState(FC.STATES.MENU));

      bindClick(this.buttons.victoryAgain, () => this.game.startLevel(1));
      bindClick(this.buttons.victoryLevels, () => {
        this.renderLevelCards();
        this.game.setState(FC.STATES.LEVEL_SELECT);
      });
      bindClick(this.buttons.victoryAchievements, () => {
        this.achievementsReturnState = FC.STATES.VICTORY;
        this.renderAchievements();
        this.game.setState(FC.STATES.ACHIEVEMENTS);
      });
      bindClick(this.buttons.victoryMenu, () => this.game.setState(FC.STATES.MENU));

      bindClick(this.buttons.resetSave, () => this.toggleResetSaveConfirm(true));
      bindClick(this.buttons.resetSaveNo, () => this.toggleResetSaveConfirm(false));
      bindClick(this.buttons.lockLandscape, () => this.enterLandscapeFullscreen());
      bindClick(this.buttons.resetSaveYes, () => {
        FC.SaveSystem.resetAll();
        FC.AudioManager.syncFromSave();
        this.syncSettingsControls();
        this.updateSoundButton();
        this.updateMenuCoins();
        this.renderLevelCards();
        this.renderAchievements();
        this.toggleResetSaveConfirm(false);
        FC.HUD.showNotice('Save data reset to defaults.', '#ffaa3b');
      });

      // Settings Sliders & Toggles (Phase 18)
      if (this.buttons.musicVol) {
        this.buttons.musicVol.addEventListener('input', (e) => {
          const val = Number(e.target.value) / 100;
          FC.SaveSystem.updateSettings({ musicVolume: val });
          FC.AudioManager.syncFromSave();
          this.syncSettingsControls();
        });
      }

      if (this.buttons.sfxVol) {
        this.buttons.sfxVol.addEventListener('input', (e) => {
          const val = Number(e.target.value) / 100;
          FC.SaveSystem.updateSettings({ sfxVolume: val });
          FC.AudioManager.syncFromSave();
          this.syncSettingsControls();
        });
      }

      if (this.buttons.toggleMusic) {
        this.buttons.toggleMusic.addEventListener('click', () => {
          const next = !FC.SaveSystem.data.settings.musicEnabled;
          FC.SaveSystem.updateSettings({ musicEnabled: next });
          FC.AudioManager.syncFromSave();
          FC.AudioManager.playClick();
          this.syncSettingsControls();
          this.updateSoundButton();
        });
      }

      if (this.buttons.toggleSfx) {
        this.buttons.toggleSfx.addEventListener('click', () => {
          const next = !FC.SaveSystem.data.settings.sfxEnabled;
          FC.SaveSystem.updateSettings({ sfxEnabled: next });
          FC.AudioManager.syncFromSave();
          if (next) FC.AudioManager.playClick();
          this.syncSettingsControls();
          this.updateSoundButton();
        });
      }

      if (this.buttons.toggleFullscreen) {
        this.buttons.toggleFullscreen.addEventListener('click', () => {
          FC.AudioManager.playClick();
          this.toggleFullscreen();
        });
      }

      document.addEventListener('fullscreenchange', () => this.syncSettingsControls());

      // Keyboard menu navigation when not actively playing
      document.addEventListener('keydown', (e) => {
        if (this.game.state === FC.STATES.PLAYING) return;
        if (
          document.activeElement &&
          document.activeElement.tagName === 'INPUT' &&
          (e.code === 'ArrowLeft' || e.code === 'ArrowRight')
        ) {
          return;
        }
        const activeScreen = this.screens[this.game.state];
        if (!activeScreen) return;
        const focusables = Array.from(
          activeScreen.querySelectorAll('button:not(.hidden), input:not(.hidden)')
        );
        if (focusables.length === 0) return;

        if (e.code === 'ArrowDown' || e.code === 'ArrowRight') {
          e.preventDefault();
          const idx = focusables.indexOf(document.activeElement);
          const next = focusables[(idx + 1) % focusables.length];
          next.focus();
        } else if (e.code === 'ArrowUp' || e.code === 'ArrowLeft') {
          e.preventDefault();
          const idx = focusables.indexOf(document.activeElement);
          const prev = focusables[(idx - 1 + focusables.length) % focusables.length];
          prev.focus();
        }
      });
    },

    openSettings(returnState) {
      this.settingsReturnState = returnState || FC.STATES.MENU;
      this.syncSettingsControls();
      this.game.setState(FC.STATES.SETTINGS);
    },

    toggleRestartConfirm(show) {
      const box = document.getElementById('pause-restart-confirm');
      if (box) {
        box.classList.toggle('hidden', !show);
        if (show) {
          requestAnimationFrame(() => box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
        }
      }
    },

    toggleResetSaveConfirm(show) {
      const box = document.getElementById('reset-save-confirm');
      if (box) {
        box.classList.toggle('hidden', !show);
        if (show) {
          requestAnimationFrame(() => box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
        }
      }
    },

    toggleFullscreen() {
      const docEl = document.documentElement;
      const reqFs = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
      if (!reqFs) {
        FC.HUD.showNotice('Fullscreen not supported in this browser.', '#ffaa3b');
        return;
      }
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        Promise.resolve(reqFs.call(docEl)).then(() => {
          FC.SaveSystem.updateSettings({ fullscreenPreferred: true });
          this.syncSettingsControls();
          if (document.body.classList.contains('is-touch') && screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape').catch(() => {});
          }
        }).catch(() => {});
      } else {
        const exitFs = document.exitFullscreen || document.webkitExitFullscreen;
        if (exitFs) {
          Promise.resolve(exitFs.call(document)).then(() => {
            FC.SaveSystem.updateSettings({ fullscreenPreferred: false });
            this.syncSettingsControls();
          }).catch(() => {});
        }
      }
    },

    enterLandscapeFullscreen() {
      const docEl = document.documentElement;
      const reqFs = docEl.requestFullscreen || docEl.webkitRequestFullscreen;

      const activateVirtualLandscape = () => {
        if (global.innerHeight > global.innerWidth) {
          document.body.classList.add('virtual-landscape');
          if (this.game && this.game.handleResize) {
            this.game.handleResize();
          }
        }
        this.updateOrientationPrompt();
      };

      const tryOrientationLock = () => {
        if (screen.orientation && screen.orientation.lock) {
          return screen.orientation.lock('landscape')
            .catch(() => screen.orientation.lock('landscape-primary'))
            .then(() => {
              setTimeout(() => {
                if (global.innerHeight > global.innerWidth) {
                  activateVirtualLandscape();
                } else {
                  this.updateOrientationPrompt();
                }
              }, 160);
            })
            .catch(activateVirtualLandscape);
        }
        activateVirtualLandscape();
        return Promise.resolve();
      };

      if (!reqFs) {
        tryOrientationLock();
        return;
      }

      let fsPromise;
      try {
        fsPromise = Promise.resolve(reqFs.call(docEl, { navigationUI: 'hide' }));
      } catch (err) {
        fsPromise = Promise.resolve(reqFs.call(docEl));
      }

      fsPromise
        .then(() => {
          FC.SaveSystem.updateSettings({ fullscreenPreferred: true });
          this.syncSettingsControls();
          return tryOrientationLock();
        })
        .catch(() => tryOrientationLock());
    },

    isPortraitGameplayView() {
      if (global.innerWidth >= global.innerHeight) {
        if (document.body.classList.contains('virtual-landscape')) {
          document.body.classList.remove('virtual-landscape');
        }
        return false;
      }
      if (document.body.classList.contains('virtual-landscape')) {
        return false;
      }
      return global.innerWidth <= 640 || document.body.classList.contains('is-touch');
    },

    isOrientationBlocked() {
      const inGame =
        this.game &&
        (this.game.state === FC.STATES.PLAYING || this.game.state === FC.STATES.PAUSED);
      return Boolean(inGame) && this.isPortraitGameplayView();
    },

    updateOrientationPrompt() {
      if (!this.rotateOverlay) return;
      const show = this.isOrientationBlocked();
      this.rotateOverlay.classList.toggle('active', show);
      this.rotateOverlay.classList.toggle('hidden', !show);
      if (!show && this.rotateHint) {
        this.rotateHint.classList.add('hidden');
      }
      if (show && FC.Input) {
        FC.Input.clear();
      }
    },

    syncSettingsControls() {
      const s = FC.SaveSystem.data.settings;
      if (this.buttons.musicVol) {
        const mv = Math.round(s.musicVolume * 100);
        this.buttons.musicVol.value = String(mv);
        if (this.buttons.musicVolLabel) this.buttons.musicVolLabel.textContent = mv + '%';
      }
      if (this.buttons.sfxVol) {
        const sv = Math.round(s.sfxVolume * 100);
        this.buttons.sfxVol.value = String(sv);
        if (this.buttons.sfxVolLabel) this.buttons.sfxVolLabel.textContent = sv + '%';
      }
      if (this.buttons.toggleMusic) {
        this.buttons.toggleMusic.textContent = s.musicEnabled ? 'MUSIC: ON' : 'MUSIC: OFF';
        this.buttons.toggleMusic.classList.toggle('sound-off', !s.musicEnabled);
      }
      if (this.buttons.toggleSfx) {
        this.buttons.toggleSfx.textContent = s.sfxEnabled ? 'SFX: ON' : 'SFX: OFF';
        this.buttons.toggleSfx.classList.toggle('sound-off', !s.sfxEnabled);
      }
      if (this.buttons.toggleFullscreen) {
        const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
        this.buttons.toggleFullscreen.textContent = isFs ? 'EXIT FULLSCREEN' : 'ENTER FULLSCREEN';
      }
    },

    updateSoundButton() {
      const enabled = FC.AudioManager.enabled;
      const btn = this.buttons.sound;
      if (!btn) return;
      const label = enabled ? 'Sound On' : 'Sound Off';
      btn.setAttribute('data-tooltip', label);
      btn.setAttribute('aria-label', label);
      btn.classList.toggle('sound-off', !enabled);
    },

    updateMenuCoins() {
      const el = document.getElementById('menu-coins-badge');
      if (el) {
        el.textContent = 'SAVED COINS: ' + (FC.SaveSystem.data.totalCoins || 0) + ' · STARS: ' + (FC.SaveSystem.data.totalStars || 0) + '/39';
      }
    },

    renderLevelCards() {
      if (!this.levelGrid) return;
      this.levelGrid.innerHTML = '';

      for (let i = 0; i < FC.LEVEL_CATALOG.length; i++) {
        const lvl = FC.LEVEL_CATALOG[i];
        const unlocked = FC.SaveSystem.isLevelUnlocked(lvl.id);
        const completed = FC.SaveSystem.isLevelCompleted(lvl.id);
        const bestStars = FC.SaveSystem.data.bestStars[lvl.id] || 0;
        const bestScore = FC.SaveSystem.data.bestScores[lvl.id] || 0;
        const bestTime = FC.SaveSystem.data.bestTimes[lvl.id];

        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'level-card' + (unlocked ? '' : ' locked');
        card.setAttribute('aria-disabled', String(!unlocked));

        const statusLabel = !unlocked
          ? 'LOCKED'
          : completed
          ? 'COMPLETED'
          : 'UNLOCKED';

        const metaHtml = unlocked
          ? '★ ' + bestStars + '/' + lvl.totalStars + ' · Score ' + bestScore + (bestTime ? ' · ' + formatSeconds(bestTime) : '')
          : 'Complete Level ' + (lvl.id - 1) + ' first';

        card.innerHTML =
          '<span class="level-num">LEVEL ' + lvl.id + ' · ' + lvl.difficulty.toUpperCase() + '</span>' +
          '<span class="level-name">' + lvl.name + '</span>' +
          '<span class="level-meta">' + metaHtml + '</span>' +
          '<span class="level-status">' + statusLabel + '</span>';

        card.addEventListener('click', () => {
          if (!unlocked) {
            card.classList.remove('shake');
            void card.offsetWidth;
            card.classList.add('shake');
            FC.AudioManager.playBump();
            return;
          }
          FC.AudioManager.playClick();
          this.game.startLevel(lvl.id);
        });

        this.levelGrid.appendChild(card);
      }
    },

    renderAchievements() {
      if (!this.achGrid) return;
      FC.Achievements.evaluate();
      this.achGrid.innerHTML = '';
      const saved = FC.SaveSystem.data.achievements || {};

      for (let i = 0; i < FC.ACHIEVEMENTS_CATALOG.length; i++) {
        const ach = FC.ACHIEVEMENTS_CATALOG[i];
        const entry = saved[ach.id] || { unlocked: false, progress: 0 };
        const card = document.createElement('div');
        card.className = 'ach-card' + (entry.unlocked ? ' unlocked' : '');
        card.innerHTML =
          '<div class="ach-head">' +
            '<span class="ach-title">' + (entry.unlocked ? '★ ' : '🔒 ') + ach.name + '</span>' +
            '<span class="ach-badge">' + (entry.unlocked ? 'UNLOCKED' : entry.progress + ' / ' + ach.target) + '</span>' +
          '</div>' +
          '<p class="ach-desc">' + ach.desc + '</p>';
        this.achGrid.appendChild(card);
      }
    },

    populateLevelComplete(game) {
      const lvl = game.currentLevelInfo;
      const p = FC.Player;
      const medal = computeMedal(game.starsCollected, lvl.totalStars, p.tookDamageThisLevel);
      const bestTime = FC.SaveSystem.data.bestTimes[lvl.id];

      document.getElementById('complete-medal').textContent = medal;
      document.getElementById('complete-title').textContent = 'LEVEL ' + lvl.id + ' COMPLETE';
      document.getElementById('complete-summary').textContent = lvl.name + ' cleared!';

      const statsEl = document.getElementById('complete-stats');
      statsEl.innerHTML =
        '<div class="summary-cell"><span class="summary-label">SCORE</span><span class="summary-val">' + p.score + '</span></div>' +
        '<div class="summary-cell"><span class="summary-label">STARS</span><span class="summary-val">' + game.starsCollected + ' / ' + lvl.totalStars + '</span></div>' +
        '<div class="summary-cell"><span class="summary-label">COINS (RUN)</span><span class="summary-val">' + game.runCoins + '</span></div>' +
        '<div class="summary-cell"><span class="summary-label">CHESTS</span><span class="summary-val">' + game.runChests + '</span></div>' +
        '<div class="summary-cell"><span class="summary-label">TIME</span><span class="summary-val">' + formatSeconds(game.elapsedTime) + '</span></div>' +
        '<div class="summary-cell"><span class="summary-label">BEST TIME</span><span class="summary-val">' + (bestTime ? formatSeconds(bestTime) : formatSeconds(game.elapsedTime)) + '</span></div>';

      if (this.buttons.completeNext) {
        const hasNext = lvl.id < 5;
        this.buttons.completeNext.classList.toggle('hidden', !hasNext);
        if (hasNext) {
          this.buttons.completeNext.textContent = 'CONTINUE TO LEVEL ' + (lvl.id + 1);
        }
      }
    },

    populateGameOver(game) {
      const lvl = game.currentLevelInfo;
      const statsEl = document.getElementById('gameover-stats');
      statsEl.innerHTML =
        '<div class="summary-cell"><span class="summary-label">SCORE</span><span class="summary-val">' + FC.Player.score + '</span></div>' +
        '<div class="summary-cell"><span class="summary-label">STARS</span><span class="summary-val">' + game.starsCollected + ' / ' + lvl.totalStars + '</span></div>' +
        '<div class="summary-cell"><span class="summary-label">COINS</span><span class="summary-val">' + game.runCoins + '</span></div>';
    },

    populateVictory(game) {
      const save = FC.SaveSystem.data;
      let totalScore = 0;
      for (let i = 1; i <= 5; i++) {
        totalScore += Number(save.bestScores[i]) || 0;
      }
      totalScore = Math.max(totalScore, FC.Player.score);

      const statsEl = document.getElementById('victory-stats');
      statsEl.innerHTML =
        '<div class="summary-cell"><span class="summary-label">TOTAL SCORE</span><span class="summary-val">' + totalScore + '</span></div>' +
        '<div class="summary-cell"><span class="summary-label">TOTAL COINS</span><span class="summary-val">' + (save.totalCoins || 0) + '</span></div>' +
        '<div class="summary-cell"><span class="summary-label">TOTAL STARS</span><span class="summary-val">' + (save.totalStars || game.starsCollected) + ' / 39</span></div>' +
        '<div class="summary-cell"><span class="summary-label">FINAL TIME</span><span class="summary-val">' + formatSeconds(game.elapsedTime) + '</span></div>';

      const levelsEl = document.getElementById('victory-levels-list');
      levelsEl.innerHTML = '';
      for (let i = 0; i < FC.LEVEL_CATALOG.length; i++) {
        const lvl = FC.LEVEL_CATALOG[i];
        const pill = document.createElement('span');
        pill.className = 'victory-level-pill';
        pill.textContent = '✓ ' + lvl.id + '. ' + lvl.name;
        levelsEl.appendChild(pill);
      }

      const achWrap = document.getElementById('victory-achievements-list');
      if (achWrap) {
        achWrap.innerHTML = '';
        const savedAch = save.achievements || {};
        let earnedCount = 0;
        for (let i = 0; i < FC.ACHIEVEMENTS_CATALOG.length; i++) {
          const ach = FC.ACHIEVEMENTS_CATALOG[i];
          if (savedAch[ach.id] && savedAch[ach.id].unlocked) {
            earnedCount += 1;
            const badge = document.createElement('span');
            badge.className = 'victory-ach-pill';
            badge.textContent = '★ ' + ach.name;
            achWrap.appendChild(badge);
          }
        }
        if (earnedCount === 0) {
          const none = document.createElement('span');
          none.className = 'victory-ach-pill';
          none.textContent = 'Adventure Complete!';
          achWrap.appendChild(none);
        }
      }
    },

    syncScreens(state) {
      this.toggleRestartConfirm(false);
      this.toggleResetSaveConfirm(false);
      this.updateMenuCoins();

      const keys = Object.keys(this.screens);
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const el = this.screens[key];
        if (!el) continue;
        const active = key === state;
        el.classList.toggle('active', active);
        el.classList.toggle('hidden', !active);
      }

      const showHud = state === FC.STATES.PLAYING || state === FC.STATES.PAUSED;
      if (state === FC.STATES.MENU && document.body.classList.contains('virtual-landscape')) {
        document.body.classList.remove('virtual-landscape');
        if (this.game && this.game.handleResize) {
          this.game.handleResize();
        }
      }
      document.body.classList.toggle('in-gameplay', showHud);
      FC.HUD.setVisible(showHud);
      this.updateOrientationPrompt();
    }
  };
})(window);
