(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  FC.Achievements = {
    sessionUnlocked: [],

    resetSession() {
      this.sessionUnlocked = [];
    },

    getProgressValue(id) {
      const d = FC.SaveSystem.data;
      switch (id) {
        case 'first_flight':
          return d.completedLevels[1] ? 1 : 0;
        case 'sky_explorer':
          return FC.SaveSystem.getCompletedLevelsCount();
        case 'star_collector':
          return Math.min(25, d.totalStars || 0);
        case 'treasure_hunter':
          return Math.min(10, d.chestsOpenedCount || 0);
        case 'coin_master':
          return Math.min(100, d.totalCoins || 0);
        case 'perfect_landing':
          return d.perfectRunAchieved ? 1 : 0;
        case 'storm_survivor':
          return d.completedLevels[4] ? 1 : 0;
        case 'palace_champion':
          return d.completedLevels[5] ? 1 : 0;
        case 'flying_expert':
          return d.expertRunAchieved ? 1 : 0;
        case 'completionist':
          return Math.min(39, d.totalStars || 0);
        default:
          return 0;
      }
    },

    evaluate() {
      const d = FC.SaveSystem.data;
      let changed = false;
      const newlyUnlocked = [];

      for (let i = 0; i < FC.ACHIEVEMENTS_CATALOG.length; i++) {
        const ach = FC.ACHIEVEMENTS_CATALOG[i];
        const progress = this.getProgressValue(ach.id);
        const existing = d.achievements[ach.id] || { unlocked: false, progress: 0 };
        const shouldUnlock = existing.unlocked || progress >= ach.target;

        if (!existing.unlocked && shouldUnlock) {
          d.achievements[ach.id] = { unlocked: true, progress: ach.target };
          newlyUnlocked.push(ach);
          this.sessionUnlocked.push(ach);
          changed = true;
        } else if (existing.progress !== progress) {
          d.achievements[ach.id] = { unlocked: existing.unlocked, progress: progress };
          changed = true;
        }
      }

      if (changed) {
        FC.SaveSystem.save();
      }

      for (let i = 0; i < newlyUnlocked.length; i++) {
        FC.AudioManager.playAchievement();
        FC.HUD.showNotice('Achievement Unlocked: ' + newlyUnlocked[i].name + '!', '#ffd86b');
      }

      return newlyUnlocked;
    }
  };
})(window);
