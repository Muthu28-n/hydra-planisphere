export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 600;
export const MAX_LEVEL = 6;

export const PHASES = [
  { name: 'RED', color: '#ff4d6d' },
  { name: 'AMBER', color: '#f5b041' },
  { name: 'CYAN', color: '#48c9b0' },
];

export const LEVEL_CONFIGS = {
  1: { name: 'Level 1: Calm Aqueduct', subtitle: 'Spin the wheel to reveal 3 Constellations. No floodgates yet!', targetPortals: 3, phaseDuration: 4.5, lockCount: 0, timeLimit: 120 },
  2: { name: 'Level 2: Split-Lane Delta', subtitle: 'Reveal 4 Constellations while barriers cycle Red, Amber, Cyan.', targetPortals: 4, phaseDuration: 3.5, lockCount: 1, timeLimit: 120 },
  3: { name: 'Level 3: Amber-Cyan Locks', subtitle: 'Faster phase cycling + 2 drifting Silted Floodgates.', targetPortals: 5, phaseDuration: 3.0, lockCount: 2, timeLimit: 120 },
  4: { name: 'Level 4: Silted Floodgates', subtitle: '3 Floodgates block the canals. Time your alignment!', targetPortals: 6, phaseDuration: 2.6, lockCount: 3, timeLimit: 120 },
  5: { name: 'Level 5: Hydra Confluence', subtitle: 'Rapid phase shifts! Reveal 7 Sky Portals.', targetPortals: 7, phaseDuration: 2.2, lockCount: 3, timeLimit: 120 },
  6: { name: 'Level 6: Abyssal Sky Portal', subtitle: 'Final Stage: 8 Sky Portals, 4 Floodgates, fast phases!', targetPortals: 8, phaseDuration: 1.9, lockCount: 4, timeLimit: 120 },
};
