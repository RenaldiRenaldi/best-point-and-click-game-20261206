import { HOTSPOTS } from './config.js';
import { inventoryHit } from './inventory.js';
import { activeHotspots, inspectHotspot, useSelectedItem } from './puzzles.js';
import { setDialogue } from './world.js';

function inside(x, y, point, radius) {
  return Math.hypot(x - point.x, y - point.y) <= radius;
}

export function hitTest(world, x, y) {
  const item = inventoryHit(x, y);
  if (item) return { id: item, cursor: 'hand', inventory: true };
  const active = activeHotspots(world);
  for (let index = active.length - 1; index >= 0; index -= 1) {
    const id = active[index];
    const spot = id === 'cat' && world.catMoved
      ? { x: Math.min(1035, world.mira.x + 104), y: 531 }
      : HOTSPOTS[id];
    const radius = id === 'rug' ? 95 : spot.radius;
    if (inside(x, y, spot, radius)) return { id: id, cursor: spot.cursor, inventory: false };
  }
  return null;
}

export function updateHover(world, x, y) {
  world.hover = hitTest(world, x, y);
  return world.hover;
}

export function handleClick(world, x, y) {
  if (world.won) {
    if (x > 421 && x < 779 && y > 510 && y < 584) return { type: 'restart' };
    return null;
  }
  if (!world.started) {
    world.started = true;
    return { type: 'start' };
  }
  const hit = hitTest(world, x, y);
  if (hit && hit.inventory) {
    world.queuedAction = null;
    world.mira.targetX = world.mira.x;
    world.mira.targetY = world.mira.y;
    world.mira.walking = false;
    return { type: 'inventory', id: hit.id };
  }
  if (hit) {
    world.mira.targetX = Math.max(100, Math.min(1100, hit.id === 'window' ? 600 : HOTSPOTS[hit.id].x - 35));
    world.mira.targetY = 540;
    world.mira.walking = true;
    world.queuedAction = { kind: 'hotspot', id: hit.id };
    return { type: 'walk' };
  }
  if (y < 610) {
    world.mira.targetX = Math.max(90, Math.min(1110, x));
    world.mira.targetY = Math.max(470, Math.min(576, y));
    world.mira.walking = true;
    world.queuedAction = null;
    setDialogue(world, 'Mira', 'A few careful steps across the boards.');
    return { type: 'walk' };
  }
  if (world.inventory.selected) world.inventory.selected = null;
  return null;
}

export function finishAction(world) {
  const action = world.queuedAction;
  world.queuedAction = null;
  world.mira.walking = false;
  if (!action) return null;
  if (action.kind === 'inventory') return { type: 'inventory', id: action.id };
  if (world.inventory.selected) {
    useSelectedItem(world, action.id);
    return null;
  }
  inspectHotspot(world, action.id);
  return null;
}

export function currentCursor(world) {
  if (world.won) return 'hand';
  return world.hover ? world.hover.cursor : 'walk';
}
