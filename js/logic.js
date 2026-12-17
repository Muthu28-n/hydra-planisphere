import { MAX_LEVEL, PHASES } from './constants.js';
import { createConstellation } from './state.js';

function angleDiff(a, b) {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d);
}

export function updateGame(state, dt) {
  if (state.flashTimer > 0) state.flashTimer = Math.max(0, state.flashTimer - dt);
  if (state.status !== 'playing' || state.showHelp) return;

  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.status = 'gameover';
    state.failReason = "Time's Up! The aqueducts flooded.";
    return;
  }

  // Cycle Red -> Amber -> Cyan barrier phases
  state.phaseTimer -= dt;
  if (state.phaseTimer <= 0) {
    state.phaseTimer = state.config.phaseDuration;
    state.phaseIndex = (state.phaseIndex + 1) % PHASES.length;
  }

  // Rotate silted floodgate locks
  for (const lock of state.locks) {
    lock.angle = (lock.angle + lock.speed * dt) % (Math.PI * 2);
  }

  const aligned = angleDiff(state.wheelAngle, state.constellation.angle) <= 0.22;
  const phaseMatch = state.phaseIndex === state.constellation.phaseIndex;
  const blockedByLock = state.locks.some((l) => angleDiff(state.wheelAngle, l.angle) <= l.arcWidth);

  if (aligned && phaseMatch && !blockedByLock) {
    state.holdTime += dt;
    if (state.holdTime >= 0.4) {
      state.holdTime = 0;
      state.portalsOpened += 1;
      state.score += 150;
      state.flashText = 'Sky Portal Opened! +150';
      state.flashTimer = 1.2;

      if (state.portalsOpened >= state.config.targetPortals) {
        state.score += Math.round(state.timeLeft * 10);
        state.status = state.level < MAX_LEVEL ? 'level_clear' : 'victory';
      } else {
        state.constellation = createConstellation();
      }
    }
  } else {
    state.holdTime = Math.max(0, state.holdTime - dt * 1.5);
  }
}
