export const WIDTH = 1200;
export const HEIGHT = 750;
export const SCENE_FLOOR = 600;
export const COLORS = {
  ink: '#30251f',
  parchment: '#f7e5be',
  red: '#bd3f37',
  gold: '#ffd46d',
  daySky: '#f3c86e',
  nightSky: '#162d50',
  blue: '#83c3d1'
};

export const HOTSPOTS = {
  window: { x: 600, y: 173, radius: 54, cursor: 'hand', label: 'THE SUN / MOON' },
  teapot: { x: 1022, y: 409, radius: 49, cursor: 'eye', label: 'TEAPOT' },
  portrait: { x: 806, y: 311, radius: 53, cursor: 'hand', label: 'PORTRAIT' },
  cat: { x: 475, y: 519, radius: 58, cursor: 'mouth', label: 'BISCUIT' },
  rug: { x: 610, y: 535, radius: 89, cursor: 'hand', label: 'RUG' },
  clock: { x: 1008, y: 267, radius: 48, cursor: 'hand', label: 'CLOCK' },
  hearth: { x: 303, y: 381, radius: 60, cursor: 'hand', label: 'HEARTH' },
  jar: { x: 143, y: 696, radius: 48, cursor: 'hand', label: 'SUN-JAR' },
  fish: { x: 307, y: 696, radius: 44, cursor: 'hand', label: 'FISH' }
};

export const ACTIVE_HOTSPOTS = {
  day: ['teapot', 'portrait', 'clock', 'cat', 'hearth', 'window'],
  night: ['cat', 'rug', 'clock', 'hearth', 'window']
};
