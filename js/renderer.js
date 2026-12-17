import { CANVAS_HEIGHT, CANVAS_WIDTH, PHASES } from './constants.js';

export function renderGame(ctx, state) {
  ctx.fillStyle = '#0b060c';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  const cx = state.centerX;
  const cy = state.centerY;
  const r = state.wheelRadius;
  const activePhase = PHASES[state.phaseIndex];

  // Outer barrier ring (cycles Red / Amber / Cyan)
  ctx.save();
  ctx.strokeStyle = activePhase.color;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 18, 0, Math.PI * 2);
  ctx.stroke();

  // Planisphere inner dial & aqueduct crosshairs
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
  ctx.stroke();

  // Silted floodgate locks
  for (const lock of state.locks) {
    ctx.strokeStyle = '#6c5b7b';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 12, lock.angle - lock.arcWidth, lock.angle + lock.arcWidth);
    ctx.stroke();
  }

  // Target Constellation
  const cPhase = PHASES[state.constellation.phaseIndex];
  const tx = cx + Math.cos(state.constellation.angle) * (r - 22);
  const ty = cy + Math.sin(state.constellation.angle) * (r - 22);
  ctx.fillStyle = cPhase.color;
  ctx.shadowColor = cPhase.color;
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.arc(tx, ty, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Star-wheel mask pointer
  const wx = cx + Math.cos(state.wheelAngle) * (r - 22);
  const wy = cy + Math.sin(state.wheelAngle) * (r - 22);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(wx, wy);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(wx, wy, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // HUD
  ctx.fillStyle = 'rgba(20, 10, 22, 0.88)';
  ctx.fillRect(14, 14, CANVAS_WIDTH - 28, 64);
  ctx.strokeStyle = 'rgba(72, 201, 176, 0.3)';
  ctx.strokeRect(14, 14, CANVAS_WIDTH - 28, 64);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#fdf7fa';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(state.config.name, 28, 36);
  ctx.fillStyle = '#d5c6d8';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(state.config.subtitle, 28, 58);

  ctx.textAlign = 'right';
  ctx.fillStyle = activePhase.color;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(`Phase: ${activePhase.name} (${state.phaseTimer.toFixed(1)}s)`, CANVAS_WIDTH - 28, 36);

  ctx.fillStyle = '#fdf7fa';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(
    `Portals: ${state.portalsOpened}/${state.config.targetPortals}  |  Time: ${state.timeLeft.toFixed(1)}s  |  Score: ${state.score}`,
    CANVAS_WIDTH - 28,
    58
  );

  if (state.flashTimer > 0 && state.flashText) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#48c9b0';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.fillText(state.flashText, CANVAS_WIDTH / 2, 102);
  }

  if (state.showHelp) {
    drawOverlay(ctx, 'How to Play: Hydra Planisphere', 'Spin the white star-beam (A/D or Drag) onto the glowing Constellation when the outer ring matches its color!', 'Click or press H / ESC to resume', '#48c9b0');
  } else if (state.status === 'level_clear') {
    drawOverlay(ctx, `Level ${state.level} Complete!`, `Score: ${state.score}`, `Press SPACE or Click for Level ${state.level + 1}`, '#48c9b0');
  } else if (state.status === 'victory') {
    drawOverlay(ctx, 'Planisphere Master! You Win!', `Final Score: ${state.score}`, 'Press R or Click to play again', '#48c9b0');
  } else if (state.status === 'gameover') {
    drawOverlay(ctx, 'Aqueduct Flooded!', state.failReason, 'Press R or Click to try again', '#ff4d6d');
  }
}

function drawOverlay(ctx, title, sub, action, color) {
  ctx.save();
  ctx.fillStyle = 'rgba(7, 4, 8, 0.88)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = color;
  ctx.font = 'bold 32px system-ui, sans-serif';
  ctx.fillText(title, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 30);
  ctx.fillStyle = '#fdf7fa';
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText(sub, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 12);
  ctx.fillStyle = '#d5c6d8';
  ctx.font = '14px system-ui, sans-serif';
  ctx.fillText(action, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 52);
  ctx.restore();
}
