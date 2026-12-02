(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  FC.Player = {
    x: 160,
    y: 320,
    width: FC.PHYSICS.carpetWidth,
    height: FC.PHYSICS.carpetHeight,
    vx: 0,
    vy: 0,
    ax: 0,
    ay: 0,
    speed: 0,
    acceleration: FC.PHYSICS.acceleration,
    maxSpeed: FC.PHYSICS.maxSpeed,
    health: 100,
    maxHealth: 100,
    lives: 3,
    maxLives: 3,
    energy: 100,
    maxEnergy: 100,
    score: 0,
    tilt: 0,
    facing: 1,
    animTime: 0,
    floatOffset: 0,
    state: 'IDLE',
    invulnTimer: 0,
    damageFlashTimer: 0,
    trailTimer: 0,
    windForceX: 0,
    windForceY: 0,
    speedModifier: 1,
    zoneProtected: false,
    boostTimer: 0,
    boostCooldown: 0,
    shieldTimer: 0,
    shieldCooldown: 0,
    tookDamageThisLevel: false,
    onLifeLost: null,

    reset(x, y) {
      this.x = x;
      this.y = y;
      this.vx = 0;
      this.vy = 0;
      this.ax = 0;
      this.ay = 0;
      this.speed = 0;
      this.health = this.maxHealth;
      this.lives = this.maxLives;
      this.energy = this.maxEnergy;
      this.score = 0;
      this.tilt = 0;
      this.facing = 1;
      this.animTime = 0;
      this.floatOffset = 0;
      this.state = 'IDLE';
      this.invulnTimer = 0;
      this.damageFlashTimer = 0;
      this.trailTimer = 0;
      this.windForceX = 0;
      this.windForceY = 0;
      this.speedModifier = 1;
      this.zoneProtected = false;
      this.boostTimer = 0;
      this.boostCooldown = 0;
      this.shieldTimer = 0;
      this.shieldCooldown = 0;
      this.tookDamageThisLevel = false;
    },

    respawnAt(x, y) {
      this.x = x;
      this.y = y;
      this.vx = 0;
      this.vy = 0;
      this.health = this.maxHealth;
      this.invulnTimer = 1.6;
      this.damageFlashTimer = 0;
      FC.World.spawnBurst(this.x + this.width * 0.5, this.y + this.height * 0.5, '#7cf5e8', 16);
    },

    getHitbox() {
      return {
        x: this.x + FC.PHYSICS.hitboxInsetX,
        y: this.y + FC.PHYSICS.hitboxInsetY,
        width: this.width - FC.PHYSICS.hitboxInsetX * 2,
        height: this.height - FC.PHYSICS.hitboxInsetY * 2
      };
    },

    activateBoost(levelInfo) {
      if (!levelInfo || !levelInfo.abilities || !levelInfo.abilities.boost) return false;
      if (this.boostTimer > 0 || this.boostCooldown > 0) return false;
      if (this.energy < FC.PHYSICS.boostCost) {
        FC.HUD.showNotice('Not enough energy for Crystal Boost!', '#ffaa3b');
        return false;
      }

      this.energy -= FC.PHYSICS.boostCost;
      this.boostTimer = FC.PHYSICS.boostDuration;
      this.boostCooldown = FC.PHYSICS.boostCooldown;
      FC.AudioManager.playBoost();
      FC.World.spawnBurst(this.x + this.width * 0.5, this.y + this.height * 0.5, '#5ce1e6', 14);
      FC.HUD.showNotice('Crystal Boost!', '#5ce1e6');
      return true;
    },

    activateShield(levelInfo) {
      if (!levelInfo || !levelInfo.abilities || !levelInfo.abilities.shield) return false;
      if (this.shieldTimer > 0 || this.shieldCooldown > 0) return false;
      if (this.energy < FC.PHYSICS.shieldCost) {
        FC.HUD.showNotice('Not enough energy for Storm Shield!', '#ffaa3b');
        return false;
      }

      this.energy -= FC.PHYSICS.shieldCost;
      this.shieldTimer = FC.PHYSICS.shieldDuration;
      this.shieldCooldown = FC.PHYSICS.shieldCooldown;
      FC.AudioManager.playShield();
      FC.World.spawnBurst(this.x + this.width * 0.5, this.y + this.height * 0.5, '#c792ff', 14);
      FC.HUD.showNotice('Storm Shield Active!', '#c792ff');
      return true;
    },

    takeDamage(amount, ignoreProtection) {
      if (this.invulnTimer > 0 && !ignoreProtection) return false;

      if (!ignoreProtection && this.shieldTimer > 0) {
        this.shieldTimer = 0;
        this.invulnTimer = 0.8;
        FC.AudioManager.playShield();
        FC.World.spawnBurst(this.x + this.width * 0.5, this.y + this.height * 0.5, '#c792ff', 14);
        FC.HUD.showNotice('Storm Shield blocked the hit!', '#c792ff');
        return false;
      }

      if (!ignoreProtection && this.zoneProtected) {
        this.invulnTimer = 0.7;
        FC.HUD.showNotice('Green Crystal Aura protected you!', '#7cf5a8');
        return false;
      }

      this.tookDamageThisLevel = true;
      this.health = Math.max(0, this.health - amount);
      this.invulnTimer = FC.PHYSICS.invulnDuration;
      this.damageFlashTimer = 0.25;
      FC.AudioManager.playDamage();
      FC.World.spawnBurst(this.x + this.width * 0.5, this.y + this.height * 0.5, '#ff6b8b', 12);

      if (this.health <= 0) {
        this.lives = Math.max(0, this.lives - 1);
        if (this.lives > 0 && this.onLifeLost) {
          this.onLifeLost();
        }
      }
      return true;
    },

    update(dt, inputVector, world) {
      this.animTime += dt;
      this.floatOffset = Math.sin(this.animTime * 3.2) * 5;

      if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      if (this.damageFlashTimer > 0) this.damageFlashTimer = Math.max(0, this.damageFlashTimer - dt);
      if (this.boostTimer > 0) this.boostTimer = Math.max(0, this.boostTimer - dt);
      if (this.boostCooldown > 0) this.boostCooldown = Math.max(0, this.boostCooldown - dt);
      if (this.shieldTimer > 0) this.shieldTimer = Math.max(0, this.shieldTimer - dt);
      if (this.shieldCooldown > 0) this.shieldCooldown = Math.max(0, this.shieldCooldown - dt);

      const boostMult = this.boostTimer > 0 ? FC.PHYSICS.boostMultiplier : 1;
      const effectiveAccel = this.acceleration * boostMult;
      const effectiveMaxSpeed = this.maxSpeed * boostMult * this.speedModifier;
      const inputMag = Math.min(1, Math.hypot(inputVector.dx, inputVector.dy));
      const inWind = Math.abs(this.windForceX) >= 1 || Math.abs(this.windForceY) >= 1;
      const analogMaxSpeed =
        inputMag > 0 && !inWind
          ? effectiveMaxSpeed * Math.max(0.22, inputMag)
          : effectiveMaxSpeed;

      this.ax = inputVector.dx * effectiveAccel + this.windForceX;
      this.ay = inputVector.dy * effectiveAccel + this.windForceY;

      this.vx += this.ax * dt;
      this.vy += this.ay * dt;

      if (Math.abs(this.vx) > 25) {
        this.facing = this.vx >= 0 ? 1 : -1;
      }

      const damping = Math.exp(-FC.PHYSICS.airResistance * dt);
      if (inputVector.dx === 0) this.vx *= damping;
      if (inputVector.dy === 0) this.vy *= damping;

      const currentSpeed = Math.hypot(this.vx, this.vy);
      if (currentSpeed > analogMaxSpeed && currentSpeed > 0) {
        const ratio = analogMaxSpeed / currentSpeed;
        const blend = Math.min(1, 9 * dt);
        const factor = currentSpeed > effectiveMaxSpeed
          ? effectiveMaxSpeed / currentSpeed
          : 1 - blend * (1 - ratio);
        this.vx *= factor;
        this.vy *= factor;
      }

      if (inputVector.dx === 0 && Math.abs(this.windForceX) < 1 && Math.abs(this.vx) < FC.PHYSICS.stopThreshold) this.vx = 0;
      if (inputVector.dy === 0 && Math.abs(this.windForceY) < 1 && Math.abs(this.vy) < FC.PHYSICS.stopThreshold) this.vy = 0;

      this.speed = Math.hypot(this.vx, this.vy);
      this.state = this.speed > 20 ? 'FLYING' : 'IDLE';

      const windMag = Math.hypot(this.windForceX, this.windForceY);
      const targetTilt =
        (this.vx / this.maxSpeed) * FC.PHYSICS.maxTiltRad +
        (this.vy / this.maxSpeed) * 0.08 +
        (this.windForceX / 420) * 0.06;
      const tiltBlend = Math.min(1, FC.PHYSICS.tiltLerpSpeed * dt);
      this.tilt += (targetTilt - this.tilt) * tiltBlend;
      this.windFlutter = Math.min(2.2, windMag / 160);

      const solids = FC.Obstacles.getAllSolids();
      const moveX = this.vx * dt;
      const moveY = this.vy * dt;
      const maxDelta = Math.max(Math.abs(moveX), Math.abs(moveY));
      const steps = Math.max(1, Math.ceil(maxDelta / FC.PHYSICS.substepDistance));

      for (let s = 0; s < steps; s++) {
        this.x += moveX / steps;
        this.y += moveY / steps;

        FC.Physics.clampToBounds(this, world.worldWidth, world.worldHeight);

        for (let i = 0; i < solids.length; i++) {
          const hit = FC.Physics.resolveSolidCollision(this, solids[i]);
          if (hit) {
            world.lastCollisionInfo = 'Solid (' + solids[i].label + ')';
            if (this.speed > 150) {
              FC.AudioManager.playBump();
              world.spawnBurst(this.x + this.width * 0.5, this.y + this.height * 0.5, '#cfe2ff', 4);
            }
          }
        }

        FC.Physics.clampToBounds(this, world.worldWidth, world.worldHeight);
      }

      // Out-of-bounds abyss fall detection (Phase 14)
      if (this.y >= world.worldHeight - this.height - 2) {
        world.lastCollisionInfo = 'Sky Abyss Fall';
        this.takeDamage(this.health, true);
      }

      FC.Physics.sanitizePlayerMotion(this);

      // Magical trail & sparkle particles (Phase 17 polish)
      this.trailTimer += dt;
      const trailInterval = this.boostTimer > 0 ? 0.018 : this.state === 'FLYING' ? 0.03 : 0.095;
      if (this.trailTimer >= trailInterval) {
        this.trailTimer = 0;
        const tailX = this.x + (this.facing < 0 ? this.width - 8 : 8);
        const tailY = this.y + this.height * 0.55 + this.floatOffset;
        world.spawnParticle(
          tailX,
          tailY + (Math.random() - 0.5) * 9,
          -this.vx * 0.18 + (Math.random() - 0.5) * 24,
          (Math.random() - 0.5) * 20,
          this.boostTimer > 0 ? 3.8 : 2.6 + Math.random() * 1.8,
          0.45,
          this.boostTimer > 0 ? '#5ce1e6' : Math.random() > 0.4 ? '#ffd86b' : '#7ae7ff'
        );
      }
    },

    render(ctx, cameraX, cameraY, overridePos) {
      const drawX = (overridePos ? overridePos.x : this.x) - (cameraX || 0);
      const drawY = (overridePos ? overridePos.y : this.y) - (cameraY || 0) + this.floatOffset;
      const cx = drawX + this.width * 0.5;
      const cy = drawY + this.height * 0.5;

      // Soft shadow beneath carpet (Phase 17)
      ctx.save();
      const shadowScale = 1 - Math.abs(this.floatOffset) * 0.015;
      ctx.fillStyle = 'rgba(8, 12, 34, 0.28)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 28 - this.floatOffset * 0.5, this.width * 0.42 * shadowScale, 6.5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 14) % 2 === 0 && !overridePos) {
        ctx.save();
        ctx.globalAlpha = 0.42;
        this.drawCarpetBody(ctx, cx, cy, overridePos ? 0 : this.tilt);
        ctx.restore();
      } else {
        this.drawCarpetBody(ctx, cx, cy, overridePos ? 0 : this.tilt);
      }

      if (!overridePos && (this.shieldTimer > 0 || this.zoneProtected)) {
        ctx.save();
        ctx.strokeStyle = this.shieldTimer > 0 ? '#c792ff' : '#7cf5a8';
        ctx.fillStyle = this.shieldTimer > 0 ? 'rgba(180, 120, 255, 0.16)' : 'rgba(110, 247, 167, 0.16)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, this.width * 0.65, this.height * 1.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    },

    drawCarpetBody(ctx, cx, cy, tiltAngle) {
      const w = this.width;
      const h = this.height;
      const flutter = 6.2 + (this.windFlutter || 0) * 3.8;
      const amp = 3.5 + (this.windFlutter || 0) * 1.4;
      const wave = Math.sin(this.animTime * flutter) * amp;
      const wave2 = Math.cos(this.animTime * flutter) * (amp * 0.85);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltAngle);

      const aura = ctx.createRadialGradient(0, 4, 8, 0, 4, w * 0.72);
      aura.addColorStop(
        0,
        this.damageFlashTimer > 0
          ? 'rgba(255, 80, 110, 0.55)'
          : this.boostTimer > 0
          ? 'rgba(92, 225, 230, 0.7)'
          : 'rgba(255, 216, 107, 0.45)'
      );
      aura.addColorStop(1, 'rgba(92, 225, 230, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.ellipse(0, 6, w * 0.68, h * 0.9, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-w * 0.5, -h * 0.42 + wave);
      ctx.quadraticCurveTo(0, -h * 0.62 - wave2, w * 0.5, -h * 0.42 - wave);
      ctx.lineTo(w * 0.45, h * 0.42 - wave);
      ctx.quadraticCurveTo(0, h * 0.62 - wave2, -w * 0.45, h * 0.42 + wave);
      ctx.closePath();

      const bodyGrad = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      if (this.damageFlashTimer > 0) {
        bodyGrad.addColorStop(0, '#ff6b8b');
        bodyGrad.addColorStop(0.5, '#ff9aa2');
        bodyGrad.addColorStop(1, '#ff6b8b');
      } else {
        bodyGrad.addColorStop(0, '#8d1c58');
        bodyGrad.addColorStop(0.5, '#c72c5e');
        bodyGrad.addColorStop(1, '#6c248f');
      }
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      ctx.lineWidth = 3;
      ctx.strokeStyle = this.boostTimer > 0 ? '#5ce1e6' : '#ffd86b';
      ctx.stroke();

      ctx.fillStyle = '#47217a';
      ctx.strokeStyle = '#ffe999';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.28);
      ctx.lineTo(w * 0.24, 0);
      ctx.lineTo(0, h * 0.28);
      ctx.lineTo(-w * 0.24, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#5ce1e6';
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#ffd86b';
      ctx.lineWidth = 2.2;
      const tassels = [
        { x: -w * 0.48, y: -h * 0.36 + wave, dx: -10, dy: -2 },
        { x: -w * 0.44, y: h * 0.36 + wave, dx: -10, dy: 4 },
        { x: w * 0.48, y: -h * 0.36 - wave, dx: 9, dy: -2 },
        { x: w * 0.44, y: h * 0.36 - wave, dx: 9, dy: 4 }
      ];
      for (let i = 0; i < tassels.length; i++) {
        const t = tassels[i];
        ctx.beginPath();
        ctx.moveTo(t.x, t.y);
        ctx.lineTo(t.x + t.dx, t.y + t.dy + wave * 0.4);
        ctx.stroke();
      }

      ctx.restore();
    }
  };
})(window);
