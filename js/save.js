(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});
  const STORAGE_KEY = 'fc_g0437_save_v1';

  function createDefaultSave() {
    return {
      version: 1,
      highestUnlockedLevel: 1,
      completedLevels: {},
      bestStars: {},
      bestScores: {},
      bestTimes: {},
      totalCoins: 0,
      totalStars: 0,
      chestsOpenedCount: 0,
      collectedCoinIds: {},
      openedChestIds: {},
      achievements: {},
      perfectRunAchieved: false,
      expertRunAchieved: false,
      gameCompleted: false,
      settings: {
        soundEnabled: true,
        musicEnabled: true,
        sfxEnabled: true,
        musicVolume: 0.65,
        sfxVolume: 0.8,
        fullscreenPreferred: false
      }
    };
  }

  function clampVol(v, fallback) {
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(0, Math.min(1, n));
  }

  FC.SaveSystem = {
    data: createDefaultSave(),

    load() {
      const defaults = createDefaultSave();
      try {
        const raw = global.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
          this.data = defaults;
          return this.data;
        }
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') {
          this.data = defaults;
          return this.data;
        }
        const rawSettings = parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : {};
        this.data = {
          ...defaults,
          ...parsed,
          highestUnlockedLevel: Math.max(1, Math.min(5, Number(parsed.highestUnlockedLevel) || 1)),
          completedLevels: parsed.completedLevels && typeof parsed.completedLevels === 'object' ? parsed.completedLevels : {},
          bestStars: parsed.bestStars && typeof parsed.bestStars === 'object' ? parsed.bestStars : {},
          bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
          bestTimes: parsed.bestTimes && typeof parsed.bestTimes === 'object' ? parsed.bestTimes : {},
          collectedCoinIds: parsed.collectedCoinIds && typeof parsed.collectedCoinIds === 'object' ? parsed.collectedCoinIds : {},
          openedChestIds: parsed.openedChestIds && typeof parsed.openedChestIds === 'object' ? parsed.openedChestIds : {},
          achievements: parsed.achievements && typeof parsed.achievements === 'object' ? parsed.achievements : {},
          totalCoins: Math.max(0, Number(parsed.totalCoins) || 0),
          totalStars: Math.max(0, Number(parsed.totalStars) || 0),
          chestsOpenedCount: Math.max(0, Number(parsed.chestsOpenedCount) || 0),
          settings: {
            ...defaults.settings,
            ...rawSettings,
            musicVolume: clampVol(rawSettings.musicVolume, defaults.settings.musicVolume),
            sfxVolume: clampVol(rawSettings.sfxVolume, defaults.settings.sfxVolume)
          }
        };
      } catch (err) {
        console.warn('[SaveSystem] Failed to parse saved data; using defaults.', err);
        this.data = defaults;
      }
      return this.data;
    },

    save() {
      try {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (err) {
        console.warn('[SaveSystem] Unable to persist save data.', err);
      }
    },

    isLevelUnlocked(levelId) {
      return levelId <= (this.data.highestUnlockedLevel || 1);
    },

    isLevelCompleted(levelId) {
      return Boolean(this.data.completedLevels[levelId]);
    },

    getCompletedLevelsCount() {
      let count = 0;
      for (let i = 1; i <= 5; i++) {
        if (this.data.completedLevels[i]) count += 1;
      }
      return count;
    },

    recordUniqueCoin(coinId) {
      if (!coinId || this.data.collectedCoinIds[coinId]) return false;
      this.data.collectedCoinIds[coinId] = true;
      this.data.totalCoins += 1;
      this.save();
      return true;
    },

    recordUniqueChest(chestId, coinReward) {
      if (!chestId || this.data.openedChestIds[chestId]) return false;
      this.data.openedChestIds[chestId] = true;
      this.data.chestsOpenedCount += 1;
      this.data.totalCoins += coinReward || 10;
      this.save();
      return true;
    },

    completeLevel(levelId, stars, score, elapsedTime, tookDamage, targetTime) {
      this.data.completedLevels[levelId] = true;

      if (levelId < 5 && this.data.highestUnlockedLevel < levelId + 1) {
        this.data.highestUnlockedLevel = levelId + 1;
      }
      if (levelId === 5) {
        this.data.highestUnlockedLevel = 5;
        this.data.gameCompleted = true;
      }

      const prevStars = Number(this.data.bestStars[levelId]) || 0;
      if (stars > prevStars) {
        this.data.bestStars[levelId] = stars;
      }

      const prevScore = Number(this.data.bestScores[levelId]) || 0;
      if (score > prevScore) {
        this.data.bestScores[levelId] = score;
      }

      const prevTime = Number(this.data.bestTimes[levelId]);
      if (!prevTime || elapsedTime < prevTime) {
        this.data.bestTimes[levelId] = Math.round(elapsedTime);
      }

      if (!tookDamage) {
        this.data.perfectRunAchieved = true;
      }
      if (targetTime && elapsedTime <= targetTime) {
        this.data.expertRunAchieved = true;
      }

      let totalStars = 0;
      for (let i = 1; i <= 5; i++) {
        totalStars += Number(this.data.bestStars[i]) || 0;
      }
      this.data.totalStars = totalStars;

      this.save();
    },

    isSoundEnabled() {
      return Boolean(this.data.settings.musicEnabled || this.data.settings.sfxEnabled);
    },

    updateSettings(partial) {
      this.data.settings = {
        ...this.data.settings,
        ...partial
      };
      this.data.settings.soundEnabled = Boolean(
        this.data.settings.musicEnabled || this.data.settings.sfxEnabled
      );
      this.save();
    },

    setSoundEnabled(enabled) {
      const val = Boolean(enabled);
      this.updateSettings({
        soundEnabled: val,
        musicEnabled: val,
        sfxEnabled: val
      });
    },

    resetAll() {
      this.data = createDefaultSave();
      this.save();
      return this.data;
    }
  };
})(window);
