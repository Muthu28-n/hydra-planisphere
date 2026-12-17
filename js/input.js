import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';

export function setupInput(canvas, getState, onRestart, onNextLevel) {
  const keys = new Set();
  let dragging = false;

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * CANVAS_WIDTH) / rect.width,
      y: ((e.clientY - rect.top) * CANVAS_HEIGHT) / rect.height,
    };
  }

  canvas.addEventListener('mousedown', (e) => {
    const state = getState();
    if (state.showHelp) { state.showHelp = false; return; }
    if (state.status === 'level_clear') { onNextLevel(); return; }
    if (state.status === 'victory' || state.status === 'gameover') { onRestart(); return; }
    dragging = true;
    const pos = toCanvasCoords(e);
    state.wheelAngle = Math.atan2(pos.y - state.centerY, pos.x - state.centerX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const state = getState();
    const pos = toCanvasCoords(e);
    state.wheelAngle = Math.atan2(pos.y - state.centerY, pos.x - state.centerX);
  });

  window.addEventListener('mouseup', () => { dragging = false; });

  window.addEventListener('keydown', (e) => {
    const state = getState();
    const key = e.key.toLowerCase();
    if (key === 'r') { onRestart(); return; }
    if (key === 'h' || key === 'escape') { state.showHelp = !state.showHelp; return; }
    if (key === ' ' && state.status === 'level_clear') { onNextLevel(); return; }
    keys.add(key);
  });

  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  return function applyInput(dt) {
    const state = getState();
    if (state.status !== 'playing' || state.showHelp) return;
    const speed = 2.8;
    if (keys.has('a') || keys.has('arrowleft')) state.wheelAngle -= speed * dt;
    if (keys.has('d') || keys.has('arrowright')) state.wheelAngle += speed * dt;
  };
}
