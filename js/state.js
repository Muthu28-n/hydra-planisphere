import { CANVAS_HEIGHT, CANVAS_WIDTH, LEVEL_CONFIGS, PHASES } from './constants.js';

export function createConstellation(phaseIndex) {
  return {
    angle: Math.random() * Math.PI * 2,
    phaseIndex: phaseIndex ?? Math.floor(Math.random() * PHASES.length),
  };
}

export function createGameState(level = 1, carryScore = 0) {
  const cfg = LEVEL_CONFIGS[level];
  const locks = [];
  for (let i = 0; i < cfg.lockCount; i++) {
    locks.push({
      angle: (i * Math.PI * 2) / Math.max(1, cfg.lockCount) + 0.6,
      speed: (i % 2 === 0 ? 1 : -1) * (0.6 + level * 0.12),
      arcWidth: 0.35,
    });
  }

  return {
    status: 'playing',
    showHelp: false,
    level,
    config: cfg,
    timeLeft: cfg.timeLimit,
    score: carryScore,
    portalsOpened: 0,
    wheelAngle: 0,
    phaseIndex: 0,
    phaseTimer: cfg.phaseDuration,
    constellation: createConstellation(0),
    locks,
    holdTime: 0,
    centerX: CANVAS_WIDTH / 2,
    centerY: CANVAS_HEIGHT / 2 + 25,
    wheelRadius: 195,
    failReason: '',
    flashText: '',
    flashTimer: 0,
  };
}
