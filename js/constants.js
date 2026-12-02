(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  FC.GAME_INFO = {
    id: 'G0437',
    title: 'Flying Carpet',
    virtualHeight: 720,
    minVirtualWidth: 800,
    maxVirtualWidth: 1600
  };

  FC.STATES = Object.freeze({
    MENU: 'MENU',
    LEVEL_SELECT: 'LEVEL_SELECT',
    INSTRUCTIONS: 'INSTRUCTIONS',
    ACHIEVEMENTS: 'ACHIEVEMENTS',
    SETTINGS: 'SETTINGS',
    PLAYING: 'PLAYING',
    PAUSED: 'PAUSED',
    LEVEL_COMPLETE: 'LEVEL_COMPLETE',
    GAME_OVER: 'GAME_OVER',
    VICTORY: 'VICTORY'
  });

  FC.PHYSICS = {
    carpetWidth: 86,
    carpetHeight: 30,
    hitboxInsetX: 12,
    hitboxInsetY: 7,
    acceleration: 1350,
    maxSpeed: 390,
    airResistance: 4.8,
    stopThreshold: 6,
    maxTiltRad: 0.22,
    tiltLerpSpeed: 9.5,
    substepDistance: 16,
    invulnDuration: 1.25,
    boostCost: 30,
    boostDuration: 1.15,
    boostCooldown: 2.2,
    boostMultiplier: 1.65,
    shieldCost: 35,
    shieldDuration: 4.5,
    shieldCooldown: 3.2
  };

  FC.LEVEL_CATALOG = [
    {
      id: 1,
      name: 'Cloud Meadow',
      difficulty: 'Easy',
      requiredStars: 3,
      totalStars: 5,
      targetTime: 90,
      theme: 'meadow',
      abilities: { boost: false, shield: false }
    },
    {
      id: 2,
      name: 'Windy Sky Bridges',
      difficulty: 'Medium',
      requiredStars: 5,
      totalStars: 7,
      targetTime: 120,
      theme: 'bridges',
      abilities: { boost: false, shield: false }
    },
    {
      id: 3,
      name: 'Crystal Caverns',
      difficulty: 'Hard',
      requiredStars: 6,
      totalStars: 8,
      targetTime: 140,
      theme: 'caverns',
      abilities: { boost: true, shield: false }
    },
    {
      id: 4,
      name: 'Storm Kingdom',
      difficulty: 'Very Hard',
      requiredStars: 7,
      totalStars: 9,
      targetTime: 160,
      theme: 'storm',
      abilities: { boost: false, shield: true }
    },
    {
      id: 5,
      name: 'The Sky Palace',
      difficulty: 'Final Challenge',
      requiredStars: 8,
      totalStars: 10,
      targetTime: 190,
      theme: 'palace',
      abilities: { boost: true, shield: true }
    }
  ];

  FC.ACHIEVEMENTS_CATALOG = [
    { id: 'first_flight', name: 'First Flight', desc: 'Complete Level 1: Cloud Meadow.', target: 1 },
    { id: 'sky_explorer', name: 'Sky Explorer', desc: 'Complete all 5 levels.', target: 5 },
    { id: 'star_collector', name: 'Star Collector', desc: 'Collect 25 stars in total.', target: 25 },
    { id: 'treasure_hunter', name: 'Treasure Hunter', desc: 'Open 10 treasure chests.', target: 10 },
    { id: 'coin_master', name: 'Coin Master', desc: 'Collect 100 magical coins.', target: 100 },
    { id: 'perfect_landing', name: 'Perfect Landing', desc: 'Complete any level without taking damage.', target: 1 },
    { id: 'storm_survivor', name: 'Storm Survivor', desc: 'Complete Level 4: Storm Kingdom.', target: 1 },
    { id: 'palace_champion', name: 'Palace Champion', desc: 'Complete Level 5: The Sky Palace.', target: 1 },
    { id: 'flying_expert', name: 'Flying Expert', desc: 'Complete any level within its target time.', target: 1 },
    { id: 'completionist', name: 'Completionist', desc: 'Collect all 39 stars across all 5 levels.', target: 39 }
  ];
})(window);
