(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  FC.Levels = {
    definitions: {
      1: {
        id: 1,
        name: 'Cloud Meadow',
        theme: 'meadow',
        worldWidth: 2600,
        worldHeight: 720,
        spawn: { x: 110, y: 340 },
        requiredStars: 3,
        objective: 'Collect at least 3 magical stars and reach the exit portal.',
        intro: {
          title: 'CLOUD MEADOW',
          text: 'Welcome to Cloud Meadow! Learn to fly your magical carpet, collect stars, and reach the portal.'
        },
        tutorials: [
          { minX: 0, text: 'Use Arrow Keys or WASD to fly.' },
          { minX: 380, text: 'Fly through the sky and explore the floating islands.' },
          { minX: 840, text: 'Collect magical stars, coins, and open treasure chests.' },
          { minX: 1350, text: 'Touch checkpoints to save your respawn point along the way.' },
          { minX: 1950, text: 'Reach the glowing portal to complete the level.' }
        ],
        solids: [
          { x: 60, y: 480, width: 260, height: 48, style: 'island', label: 'Starting Island' },
          { x: 460, y: 420, width: 170, height: 44, style: 'island', label: 'Meadow Island' },
          { x: 760, y: 230, width: 130, height: 85, style: 'ruin', label: 'Floating Rock' },
          { x: 1020, y: 460, width: 200, height: 44, style: 'island', label: 'Cloud Platform' },
          { x: 1350, y: 150, width: 110, height: 140, style: 'ruin', label: 'Sky Pillar' },
          { x: 1620, y: 430, width: 180, height: 46, style: 'island', label: 'Green Terrace' },
          { x: 1940, y: 260, width: 120, height: 110, style: 'ruin', label: 'Floating Boulder' },
          { x: 2260, y: 460, width: 270, height: 50, style: 'island', label: 'Portal Sanctuary' }
        ],
        pressurePlates: [
          { x: 515, y: 408, width: 64, platformId: 'm-plat-1', permanent: true, message: 'Cloud Lift activated!' }
        ],
        movingSolids: [
          { id: 'm-plat-1', x: 650, y: 440, width: 110, height: 24, dx: 0, dy: -110, speed: 1.2, requiresActivation: true, style: 'island', label: 'Cloud Lift' }
        ],
        hazards: [
          { x: 1120, y: 255, radius: 24, damage: 20, label: 'Wild Spark' },
          { x: 1730, y: 220, radius: 24, damage: 20, label: 'Wild Spark' }
        ],
        checkpoints: [
          { x: 1120, y: 438, respawnX: 1080, respawnY: 390 },
          { x: 1755, y: 408, respawnX: 1705, respawnY: 360 }
        ],
        coins: [
          { x: 350, y: 360 }, { x: 395, y: 345 }, { x: 465, y: 345 },
          { x: 695, y: 310 }, { x: 890, y: 350 }, { x: 960, y: 390 },
          { x: 1255, y: 340 }, { x: 1310, y: 325 }, { x: 1510, y: 365 },
          { x: 1565, y: 380 }, { x: 1850, y: 355 }, { x: 2070, y: 400 },
          { x: 2150, y: 370 }, { x: 2320, y: 410 }
        ],
        chests: [
          { x: 795, y: 198, coinReward: 10 },
          { x: 1645, y: 398, coinReward: 10 }
        ],
        stars: [
          { x: 545, y: 300 },
          { x: 875, y: 155 },
          { x: 1175, y: 365 },
          { x: 1705, y: 315 },
          { x: 2140, y: 215 }
        ],
        portal: { x: 2420, y: 365 }
      },

      2: {
        id: 2,
        name: 'Windy Sky Bridges',
        theme: 'bridges',
        worldWidth: 3000,
        worldHeight: 720,
        spawn: { x: 100, y: 340 },
        requiredStars: 5,
        objective: 'Cross the windy bridges, gather 5 stars, and enter the portal.',
        intro: {
          title: 'WINDY SKY BRIDGES',
          text: 'Strong winds sweep across the ancient sky bridges. Guide your carpet carefully, collect magical stars, and reach the portal.'
        },
        tutorials: [
          { minX: 0, text: 'Fly carefully across the narrow sky bridges.' },
          { minX: 520, text: 'Watch the HUD wind indicator when entering wind currents.' },
          { minX: 1180, text: 'Purple switches reveal hidden cloud paths with secret treasure!' },
          { minX: 2200, text: 'Collect at least 5 stars to unlock the exit portal.' }
        ],
        solids: [
          { x: 50, y: 480, width: 240, height: 46, style: 'island', label: 'Bridge Landing' },
          { x: 370, y: 430, width: 220, height: 28, style: 'bridge', label: 'Narrow Bridge' },
          { x: 700, y: 320, width: 210, height: 28, style: 'bridge', label: 'High Sky Bridge' },
          { x: 1020, y: 490, width: 220, height: 30, style: 'bridge', label: 'Lower Bridge' },
          { x: 1380, y: 170, width: 110, height: 150, style: 'ruin', label: 'Ancient Pillar' },
          { x: 1620, y: 420, width: 230, height: 28, style: 'bridge', label: 'Windy Span' },
          { x: 2020, y: 260, width: 190, height: 28, style: 'bridge', label: 'Upper Span' },
          { x: 2350, y: 460, width: 180, height: 34, style: 'bridge', label: 'East Bridge' },
          { x: 2660, y: 470, width: 280, height: 50, style: 'island', label: 'Portal Platform' }
        ],
        switches: [
          { id: 'b-sw-secret', x: 1125, y: 330, kind: 'purple', secretId: 'b-secret-1', message: 'A hidden sky path has been revealed!' }
        ],
        pressurePlates: [
          { x: 445, y: 418, width: 64, platformId: 'b-lift-1', message: 'Holding Plate: Bridge Lift active!' }
        ],
        secretPlatforms: [
          { id: 'b-secret-1', x: 1210, y: 160, width: 150, height: 26, label: 'Secret Sky Terrace' }
        ],
        movingSolids: [
          { id: 'b-lift-1', x: 1340, y: 420, width: 140, height: 26, dx: 150, dy: 0, speed: 1.3, style: 'bridge', label: 'Moving Bridge' },
          { x: 1930, y: 360, width: 42, height: 130, dx: 0, dy: 140, speed: 1.5, isHazard: true, damage: 22, label: 'Wind Barrier' }
        ],
        windZones: [
          { x: 560, y: 120, width: 260, height: 340, forceX: 160, forceY: -130, label: 'Upward Tailwind' },
          { x: 1160, y: 100, width: 260, height: 360, forceX: -195, forceY: 0, label: 'Headwind Current' },
          { x: 1760, y: 90, width: 260, height: 360, forceX: 0, forceY: 165, label: 'Downdraft' },
          { x: 2220, y: 130, width: 280, height: 340, forceX: 220, forceY: -90, label: 'Strong Gale' }
        ],
        hazards: [
          { x: 960, y: 215, radius: 22, damage: 20, label: 'Sky Mine' },
          { x: 2260, y: 310, radius: 24, damage: 22, label: 'Sky Mine' }
        ],
        checkpoints: [
          { x: 1090, y: 468, respawnX: 1040, respawnY: 420 },
          { x: 2100, y: 238, respawnX: 2050, respawnY: 190 }
        ],
        coins: [
          { x: 310, y: 375 }, { x: 420, y: 375 }, { x: 530, y: 375 },
          { x: 640, y: 270 }, { x: 840, y: 265 }, { x: 1050, y: 430 },
          { x: 1210, y: 115 }, { x: 1520, y: 350 }, { x: 1690, y: 365 },
          { x: 1800, y: 365 }, { x: 2040, y: 210 }, { x: 2360, y: 405 },
          { x: 2565, y: 400 }, { x: 2720, y: 410 }
        ],
        chests: [
          { x: 1265, y: 128, coinReward: 10 },
          { x: 2425, y: 428, coinReward: 10 }
        ],
        stars: [
          { x: 480, y: 350 },
          { x: 785, y: 235 },
          { x: 1130, y: 410 },
          { x: 1445, y: 115 },
          { x: 1730, y: 335 },
          { x: 2165, y: 175 },
          { x: 2495, y: 345 }
        ],
        portal: { x: 2820, y: 365 }
      },

      3: {
        id: 3,
        name: 'Crystal Caverns',
        theme: 'caverns',
        worldWidth: 3400,
        worldHeight: 720,
        spawn: { x: 100, y: 360 },
        requiredStars: 6,
        objective: 'Solve crystal switch gates, collect 6 stars, and reach the portal.',
        intro: {
          title: 'CRYSTAL CAVERNS',
          text: 'Deep beneath the sky kingdom lies a mysterious cavern filled with magical crystals. Explore the caves, collect crystal energy, open ancient gates, and find the exit portal.'
        },
        tutorials: [
          { minX: 0, text: 'Collect Crystal Energy pickups and press Shift for Crystal Boost.' },
          { minX: 880, text: 'Activate switches & timed gates—fly through before timed gates close!' },
          { minX: 1650, text: 'Dual-switch gates require activating both crystal switches!' }
        ],
        solids: [
          { x: 40, y: 500, width: 240, height: 46, style: 'ruin', label: 'Cavern Entry' },
          { x: 380, y: 0, width: 120, height: 220, style: 'ruin', label: 'Stalactite' },
          { x: 380, y: 480, width: 180, height: 240, style: 'ruin', label: 'Crystal Spire' },
          { x: 760, y: 290, width: 160, height: 42, style: 'ruin', label: 'Crystal Ledge' },
          { x: 1160, y: 0, width: 60, height: 230, style: 'ruin', label: 'Gate Frame Top' },
          { x: 1160, y: 470, width: 60, height: 250, style: 'ruin', label: 'Gate Frame Bottom' },
          { x: 1480, y: 460, width: 200, height: 44, style: 'ruin', label: 'Cavern Floor' },
          { x: 1860, y: 170, width: 130, height: 150, style: 'ruin', label: 'Crystal Pillar' },
          { x: 2420, y: 0, width: 60, height: 220, style: 'ruin', label: 'Inner Gate Top' },
          { x: 2420, y: 460, width: 60, height: 260, style: 'ruin', label: 'Inner Gate Bottom' },
          { x: 2740, y: 490, width: 220, height: 44, style: 'ruin', label: 'Sanctum Bridge' },
          { x: 3060, y: 490, width: 280, height: 52, style: 'ruin', label: 'Portal Cavern' }
        ],
        switches: [
          { id: 'c-sw-1', x: 1030, y: 170, kind: 'crystal', gateId: 'c-gate-1', message: 'Timed Crystal Gate opened (8s)!' },
          { id: 'c-sw-2a', x: 2180, y: 175, kind: 'blue', gateId: 'c-gate-2', message: 'Crystal Switch 1/2 Activated!' },
          { id: 'c-sw-2b', x: 2250, y: 530, kind: 'crystal', gateId: 'c-gate-2', message: 'Crystal Switch 2/2 Activated!' }
        ],
        pressurePlates: [
          { x: 1555, y: 448, width: 64, secretId: 'c-secret-1', permanent: true, message: 'Secret Crystal Ledge Revealed!' }
        ],
        secretPlatforms: [
          { id: 'c-secret-1', x: 1510, y: 130, width: 150, height: 26, label: 'Hidden Crystal Grotto' }
        ],
        gates: [
          { id: 'c-gate-1', name: 'Timed Crystal Gate', x: 1175, y: 230, width: 32, height: 240, timedDuration: 8.5 },
          { id: 'c-gate-2', name: 'Twin-Switch Gate', x: 2435, y: 220, width: 32, height: 240, requiredSwitches: ['c-sw-2a', 'c-sw-2b'] }
        ],
        crystalZones: [
          { x: 640, y: 130, width: 170, height: 130, kind: 'blue', label: 'Energy Recharge Zone' },
          { x: 1620, y: 230, width: 170, height: 160, kind: 'purple', label: 'Slow Crystal Mist' },
          { x: 2620, y: 240, width: 170, height: 160, kind: 'green', label: 'Protective Aura Zone' }
        ],
        movingSolids: [
          { id: 'c-bar-1', x: 1450, y: 160, width: 38, height: 140, dx: 0, dy: 150, speed: 1.6, isHazard: true, damage: 22, label: 'Crystal Barrier' }
        ],
        timedHazards: [
          { x: 2560, y: 260, width: 26, height: 180, period: 3.4, activeFraction: 0.4, offset: 0.5, damage: 22 }
        ],
        turrets: [
          { x: 2940, y: 310, dirX: -1, dirY: 0, speed: 240, interval: 3.1, offset: 0.6, damage: 20, color: '#5ce1e6' }
        ],
        rotatingHazards: [
          { cx: 2070, cy: 360, armLength: 82, orbRadius: 16, speed: 1.8, label: 'Spinning Crystal' }
        ],
        fallingHazards: [
          { x: 910, y: 30, radius: 18, interval: 3.6, offset: 0.4, damage: 24 },
          { x: 2840, y: 30, radius: 18, interval: 3.4, offset: 1.5, damage: 24 }
        ],
        hazards: [
          { x: 580, y: 360, radius: 22, damage: 22, label: 'Crystal Spike' },
          { x: 2590, y: 175, radius: 22, damage: 22, label: 'Crystal Spike' }
        ],
        checkpoints: [
          { x: 1500, y: 438, respawnX: 1455, respawnY: 385 },
          { x: 2770, y: 468, respawnX: 2720, respawnY: 420 }
        ],
        coins: [
          { x: 310, y: 350 }, { x: 640, y: 340 }, { x: 750, y: 235 },
          { x: 1090, y: 345 }, { x: 1290, y: 355 }, { x: 1500, y: 85 },
          { x: 1740, y: 355 }, { x: 1930, y: 375 }, { x: 2140, y: 250 },
          { x: 2320, y: 345 }, { x: 2530, y: 350 }, { x: 2750, y: 340 },
          { x: 2980, y: 390 }, { x: 3110, y: 420 }
        ],
        chests: [
          { x: 1565, y: 98, coinReward: 10 },
          { x: 2905, y: 458, coinReward: 10 }
        ],
        energyPickups: [
          { x: 320, y: 260, kind: 'crystal', amount: 35 },
          { x: 875, y: 215, kind: 'crystal', amount: 35 },
          { x: 1370, y: 340, kind: 'crystal', amount: 35 },
          { x: 1920, y: 480, kind: 'crystal', amount: 35 },
          { x: 2690, y: 390, kind: 'crystal', amount: 35 }
        ],
        stars: [
          { x: 440, y: 350 },
          { x: 840, y: 440 },
          { x: 1030, y: 270 },
          { x: 1650, y: 380 },
          { x: 1930, y: 110 },
          { x: 2295, y: 155 },
          { x: 2825, y: 375 },
          { x: 3010, y: 260 }
        ],
        portal: { x: 3230, y: 380 }
      },

      4: {
        id: 4,
        name: 'Storm Kingdom',
        theme: 'storm',
        worldWidth: 3700,
        worldHeight: 720,
        spawn: { x: 100, y: 350 },
        requiredStars: 7,
        objective: 'Survive lightning & storm gusts, collect 7 stars, and unlock the portal.',
        intro: {
          title: 'STORM KINGDOM',
          text: 'The storm has taken control of the floating kingdom. Navigate powerful winds, avoid dangerous lightning, collect storm energy, and find the portal hidden beyond the castle.'
        },
        tutorials: [
          { minX: 0, text: 'Collect Storm Energy and press Space or E to activate Storm Shield.' },
          { minX: 800, text: 'Watch out for storm turrets and lightning strike columns!' },
          { minX: 1800, text: 'Activate both Storm Switches to open the Inner Keep Gate.' }
        ],
        solids: [
          { x: 50, y: 490, width: 240, height: 48, style: 'ruin', label: 'Castle Outpost' },
          { x: 440, y: 420, width: 170, height: 30, style: 'bridge', label: 'Storm Bridge' },
          { x: 820, y: 260, width: 180, height: 34, style: 'ruin', label: 'Watchtower Ledge' },
          { x: 1320, y: 0, width: 60, height: 220, style: 'ruin', label: 'Castle Wall Top' },
          { x: 1320, y: 460, width: 60, height: 260, style: 'ruin', label: 'Castle Wall Bottom' },
          { x: 1640, y: 460, width: 210, height: 34, style: 'bridge', label: 'Thunder Span' },
          { x: 2080, y: 220, width: 150, height: 140, style: 'ruin', label: 'Storm Bastion' },
          { x: 2660, y: 0, width: 60, height: 220, style: 'ruin', label: 'Keep Wall Top' },
          { x: 2660, y: 470, width: 60, height: 250, style: 'ruin', label: 'Keep Wall Bottom' },
          { x: 2980, y: 450, width: 210, height: 36, style: 'bridge', label: 'Royal Causeway' },
          { x: 3340, y: 480, width: 300, height: 50, style: 'ruin', label: 'Storm Portal Keep' }
        ],
        switches: [
          { id: 's-sw-1', x: 1180, y: 520, kind: 'storm', gateId: 's-gate-1', message: 'Outer Storm Gate opened (9s)!' },
          { id: 's-sw-2a', x: 2380, y: 520, kind: 'blue', gateId: 's-gate-2', message: 'Keep Switch 1/2 Activated!' },
          { id: 's-sw-2b', x: 2510, y: 175, kind: 'storm', gateId: 's-gate-2', message: 'Keep Switch 2/2 Activated!' },
          { id: 's-sw-sec', x: 1940, y: 165, kind: 'purple', secretId: 's-secret-1', message: 'Hidden Storm Treasury revealed!' }
        ],
        pressurePlates: [
          { x: 495, y: 408, width: 64, platformId: 's-mplat-1', permanent: true, message: 'Floating Battlement Activated!' }
        ],
        secretPlatforms: [
          { id: 's-secret-1', x: 1840, y: 560, width: 150, height: 26, label: 'Hidden Storm Ledge' }
        ],
        gates: [
          { id: 's-gate-1', name: 'Outer Storm Gate', x: 1334, y: 220, width: 32, height: 240, timedDuration: 9.0 },
          { id: 's-gate-2', name: 'Inner Storm Keep', x: 2674, y: 220, width: 32, height: 250, requiredSwitches: ['s-sw-2a', 's-sw-2b'] }
        ],
        windZones: [
          { x: 560, y: 100, width: 250, height: 340, forceX: 230, forceY: -100, label: 'Storm Tailwind' },
          { x: 960, y: 90, width: 260, height: 360, forceX: -240, forceY: 90, gustPeriod: 4.5, gustOffset: 0.5, label: 'Sudden Storm Gust' },
          { x: 1860, y: 100, width: 260, height: 420, forceX: 0, forceY: -220, label: 'Storm Updraft' },
          { x: 2840, y: 90, width: 270, height: 360, forceX: -230, forceY: 0, gustPeriod: 4.2, gustOffset: 1.4, label: 'Castle Crosswind' }
        ],
        lightningZones: [
          { x: 670, y: 0, width: 68, height: 720, interval: 3.8, offset: 0.3, damage: 28 },
          { x: 1520, y: 0, width: 72, height: 720, interval: 3.6, offset: 1.6, damage: 28 },
          { x: 2320, y: 0, width: 72, height: 720, interval: 3.4, offset: 0.8, damage: 28 },
          { x: 3140, y: 0, width: 70, height: 720, interval: 3.7, offset: 2.0, damage: 28 }
        ],
        timedHazards: [
          { x: 2800, y: 220, width: 26, height: 190, period: 3.2, activeFraction: 0.42, offset: 0.8, damage: 24 }
        ],
        turrets: [
          { x: 1980, y: 310, dirX: -1, dirY: 0, speed: 255, interval: 3.0, offset: 0.4, damage: 22, color: '#c792ff' }
        ],
        movingSolids: [
          { x: 1730, y: 150, width: 40, height: 150, dx: 0, dy: 160, speed: 1.7, isHazard: true, damage: 24, label: 'Storm Barrier' },
          { id: 's-mplat-1', x: 2940, y: 160, width: 130, height: 30, dx: 180, dy: 0, speed: 1.5, requiresActivation: true, style: 'bridge', label: 'Floating Battlement' }
        ],
        rotatingHazards: [
          { cx: 2155, cy: 480, armLength: 78, orbRadius: 16, speed: 2.1, label: 'Storm Orb' }
        ],
        fallingHazards: [
          { x: 1100, y: 30, radius: 18, interval: 3.4, offset: 0.5, damage: 24 },
          { x: 2460, y: 30, radius: 18, interval: 3.2, offset: 1.7, damage: 24 }
        ],
        checkpoints: [
          { x: 1690, y: 438, respawnX: 1640, respawnY: 390 },
          { x: 3005, y: 428, respawnX: 2955, respawnY: 380 }
        ],
        coins: [
          { x: 310, y: 360 }, { x: 445, y: 375 }, { x: 760, y: 210 },
          { x: 1050, y: 340 }, { x: 1260, y: 345 }, { x: 1580, y: 380 },
          { x: 1835, y: 505 }, { x: 1975, y: 505 }, { x: 2280, y: 320 },
          { x: 2550, y: 345 }, { x: 2750, y: 325 }, { x: 2965, y: 385 },
          { x: 3230, y: 340 }, { x: 3410, y: 420 }
        ],
        chests: [
          { x: 1895, y: 528, coinReward: 10 },
          { x: 3125, y: 418, coinReward: 10 }
        ],
        energyPickups: [
          { x: 350, y: 270, kind: 'storm', amount: 40 },
          { x: 900, y: 190, kind: 'storm', amount: 40 },
          { x: 1480, y: 350, kind: 'storm', amount: 40 },
          { x: 2260, y: 150, kind: 'storm', amount: 40 },
          { x: 2895, y: 350, kind: 'storm', amount: 40 }
        ],
        stars: [
          { x: 530, y: 325 },
          { x: 910, y: 380 },
          { x: 1180, y: 220 },
          { x: 1470, y: 520 },
          { x: 1745, y: 380 },
          { x: 2155, y: 150 },
          { x: 2510, y: 420 },
          { x: 3060, y: 325 },
          { x: 3250, y: 220 }
        ],
        portal: { x: 3510, y: 375 }
      },

      5: {
        id: 5,
        name: 'The Sky Palace',
        theme: 'palace',
        worldWidth: 4200,
        worldHeight: 720,
        spawn: { x: 100, y: 350 },
        requiredStars: 8,
        objective: 'Master all powers, open both palace gates, collect 8 stars, and claim victory!',
        intro: {
          title: 'THE SKY PALACE',
          text: 'You have crossed the clouds, explored the crystal caverns, and survived the storm kingdom. Now reach the legendary Sky Palace, overcome its final challenges, and complete your magical journey.'
        },
        tutorials: [
          { minX: 0, text: 'Use Shift for Crystal Boost and Space / E for Storm Shield!' },
          { minX: 1100, text: 'Combine winds, crystal speed, and shields across the golden palace!' }
        ],
        solids: [
          { x: 50, y: 495, width: 250, height: 50, style: 'marble', label: 'Palace Courtyard' },
          { x: 430, y: 430, width: 210, height: 28, style: 'bridge', label: 'Golden Bridge' },
          { x: 820, y: 270, width: 170, height: 32, style: 'marble', label: 'Marble Terrace' },
          { x: 1420, y: 0, width: 64, height: 220, style: 'marble', label: 'Palace Arch Top' },
          { x: 1420, y: 460, width: 64, height: 260, style: 'marble', label: 'Palace Arch Bottom' },
          { x: 1740, y: 465, width: 220, height: 34, style: 'marble', label: 'Royal Gallery' },
          { x: 2220, y: 180, width: 140, height: 150, style: 'marble', label: 'Palace Pillar' },
          { x: 2940, y: 0, width: 64, height: 215, style: 'marble', label: 'Throne Arch Top' },
          { x: 2940, y: 465, width: 64, height: 255, style: 'marble', label: 'Throne Arch Bottom' },
          { x: 3260, y: 440, width: 220, height: 34, style: 'bridge', label: 'Victory Causeway' },
          { x: 3780, y: 475, width: 340, height: 56, style: 'marble', label: 'Throne Sanctuary' }
        ],
        switches: [
          { id: 'p-sw-1', x: 1270, y: 175, kind: 'golden', gateId: 'p-gate-1', message: 'Outer Palace Gate opened (9s)!' },
          { id: 'p-sw-2a', x: 2740, y: 165, kind: 'crystal', gateId: 'p-gate-2', message: 'Throne Switch 1/2 Activated!' },
          { id: 'p-sw-2b', x: 2780, y: 515, kind: 'golden', gateId: 'p-gate-2', message: 'Throne Switch 2/2 Activated!' },
          { id: 'p-sw-sec', x: 2040, y: 150, kind: 'purple', secretId: 'p-secret-1', message: 'Secret Royal Vault revealed!' }
        ],
        pressurePlates: [
          { x: 500, y: 418, width: 64, platformId: 'p-mplat-1', permanent: true, message: 'Royal Marble Lift Activated!' }
        ],
        secretPlatforms: [
          { id: 'p-secret-1', x: 1990, y: 560, width: 160, height: 26, label: 'Secret Royal Vault' }
        ],
        gates: [
          { id: 'p-gate-1', name: 'Outer Palace Gate', x: 1436, y: 220, width: 32, height: 240, timedDuration: 9.5 },
          { id: 'p-gate-2', name: 'Throne Room Gate', x: 2956, y: 215, width: 32, height: 250, requiredSwitches: ['p-sw-2a', 'p-sw-2b'] }
        ],
        windZones: [
          { x: 640, y: 110, width: 260, height: 340, forceX: 230, forceY: -90, label: 'Palace Tailwind' },
          { x: 1960, y: 100, width: 260, height: 360, forceX: -240, forceY: 0, gustPeriod: 4.2, gustOffset: 0.4, label: 'Golden Gale' },
          { x: 3240, y: 110, width: 270, height: 350, forceX: 240, forceY: -120, label: 'Ascension Draft' }
        ],
        crystalZones: [
          { x: 1030, y: 270, width: 170, height: 150, kind: 'blue', label: 'Royal Mana Well' },
          { x: 2520, y: 220, width: 170, height: 160, kind: 'green', label: 'Palace Ward' }
        ],
        lightningZones: [
          { x: 1600, y: 0, width: 70, height: 720, interval: 3.5, offset: 0.4, damage: 28 },
          { x: 2440, y: 0, width: 70, height: 720, interval: 3.3, offset: 1.5, damage: 28 },
          { x: 3540, y: 0, width: 72, height: 720, interval: 3.2, offset: 0.9, damage: 28 }
        ],
        timedHazards: [
          { x: 3120, y: 210, width: 26, height: 190, period: 3.1, activeFraction: 0.42, offset: 0.5, damage: 25 }
        ],
        turrets: [
          { x: 2480, y: 360, dirX: -1, dirY: 0, speed: 270, interval: 2.9, offset: 0.4, damage: 24, color: '#ffd86b' },
          { x: 3680, y: 280, dirX: -1, dirY: 0, speed: 270, interval: 3.0, offset: 1.4, damage: 24, color: '#ffd86b' }
        ],
        movingSolids: [
          { x: 1790, y: 150, width: 42, height: 150, dx: 0, dy: 165, speed: 1.85, isHazard: true, damage: 25, label: 'Energy Beam' },
          { id: 'p-mplat-1', x: 3440, y: 270, width: 140, height: 28, dx: 170, dy: 0, speed: 1.6, requiresActivation: true, style: 'marble', label: 'Floating Marble' }
        ],
        rotatingHazards: [
          { cx: 1120, cy: 500, armLength: 74, orbRadius: 15, speed: 2.0, label: 'Palace Sentinel' },
          { cx: 2290, cy: 470, armLength: 82, orbRadius: 16, speed: -2.2, label: 'Golden Sentinel' }
        ],
        fallingHazards: [
          { x: 1200, y: 30, radius: 18, interval: 3.4, offset: 0.3, damage: 25 },
          { x: 2720, y: 30, radius: 18, interval: 3.2, offset: 1.3, damage: 25 }
        ],
        checkpoints: [
          { x: 1800, y: 443, respawnX: 1745, respawnY: 395 },
          { x: 3285, y: 418, respawnX: 3235, respawnY: 370 }
        ],
        coins: [
          { x: 340, y: 350 }, { x: 445, y: 380 }, { x: 740, y: 230 },
          { x: 1090, y: 340 }, { x: 1350, y: 340 }, { x: 1670, y: 360 },
          { x: 1990, y: 510 }, { x: 2135, y: 510 }, { x: 2400, y: 320 },
          { x: 2640, y: 360 }, { x: 2905, y: 390 }, { x: 3190, y: 350 },
          { x: 3500, y: 365 }, { x: 3840, y: 410 }
        ],
        chests: [
          { x: 2045, y: 528, coinReward: 10 },
          { x: 3425, y: 408, coinReward: 10 }
        ],
        energyPickups: [
          { x: 360, y: 260, kind: 'crystal', amount: 40 },
          { x: 845, y: 205, kind: 'storm', amount: 40 },
          { x: 1570, y: 340, kind: 'crystal', amount: 40 },
          { x: 2150, y: 425, kind: 'storm', amount: 40 },
          { x: 2860, y: 290, kind: 'crystal', amount: 40 },
          { x: 3325, y: 280, kind: 'storm', amount: 40 }
        ],
        stars: [
          { x: 535, y: 325 },
          { x: 945, y: 175 },
          { x: 1270, y: 295 },
          { x: 1560, y: 520 },
          { x: 1850, y: 375 },
          { x: 2290, y: 120 },
          { x: 2610, y: 300 },
          { x: 2835, y: 165 },
          { x: 3420, y: 315 },
          { x: 3680, y: 210 }
        ],
        portal: { x: 3980, y: 365 }
      }
    },

    get(levelId) {
      return this.definitions[levelId] || this.definitions[1];
    }
  };
})(window);
