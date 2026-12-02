(function (global) {
  'use strict';

  const FC = (global.FC = global.FC || {});

  FC.Physics = {
    aabbOverlap(a, b) {
      return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
      );
    },

    circleOverlap(a, b) {
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const rSum = a.radius + b.radius;
      return dx * dx + dy * dy <= rSum * rSum;
    },

    aabbCircleOverlap(rect, circle) {
      const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width));
      const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height));
      const dx = circle.x - closestX;
      const dy = circle.y - closestY;
      return dx * dx + dy * dy <= circle.radius * circle.radius;
    },

    // Resolves AABB vs solid obstacle by pushing the player along the minimum penetration axis
    resolveSolidCollision(player, solidBox) {
      const hitbox = player.getHitbox();
      if (!this.aabbOverlap(hitbox, solidBox)) {
        return null;
      }

      const overlapLeft = hitbox.x + hitbox.width - solidBox.x;
      const overlapRight = solidBox.x + solidBox.width - hitbox.x;
      const overlapTop = hitbox.y + hitbox.height - solidBox.y;
      const overlapBottom = solidBox.y + solidBox.height - hitbox.y;

      const minX = Math.min(overlapLeft, overlapRight);
      const minY = Math.min(overlapTop, overlapBottom);

      if (minX < minY) {
        if (overlapLeft < overlapRight) {
          player.x -= overlapLeft;
          if (player.vx > 0) player.vx *= -0.18;
          return { axis: 'x', normal: -1 };
        }
        player.x += overlapRight;
        if (player.vx < 0) player.vx *= -0.18;
        return { axis: 'x', normal: 1 };
      }

      if (overlapTop < overlapBottom) {
        player.y -= overlapTop;
        if (player.vy > 0) player.vy *= -0.18;
        return { axis: 'y', normal: -1 };
      }
      player.y += overlapBottom;
      if (player.vy < 0) player.vy *= -0.18;
      return { axis: 'y', normal: 1 };
    },

    clampToBounds(player, worldWidth, worldHeight) {
      const maxX = Math.max(0, worldWidth - player.width);
      const maxY = Math.max(0, worldHeight - player.height);

      if (player.x < 0) {
        player.x = 0;
        if (player.vx < 0) player.vx = 0;
      } else if (player.x > maxX) {
        player.x = maxX;
        if (player.vx > 0) player.vx = 0;
      }

      if (player.y < 0) {
        player.y = 0;
        if (player.vy < 0) player.vy = 0;
      } else if (player.y > maxY) {
        player.y = maxY;
        if (player.vy > 0) player.vy = 0;
      }
    },

    sanitizePlayerMotion(player) {
      if (!Number.isFinite(player.vx)) player.vx = 0;
      if (!Number.isFinite(player.vy)) player.vy = 0;
      if (!Number.isFinite(player.x)) player.x = 120;
      if (!Number.isFinite(player.y)) player.y = 300;
    }
  };
})(window);
