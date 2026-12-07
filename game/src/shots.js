import { inspectHotspot, useSelectedItem } from './puzzles.js';
import { createWorld } from './world.js';
import { chooseItem } from './inventory.js';

const CLOCK_CLUE_HOUR = 3;

// Captures earn the ember through the same night/day sequence as a player.

function playStory(world, name) {
  if (name === 'night') {
    inspectHotspot(world, 'window');
    inspectHotspot(world, 'hearth');
    inspectHotspot(world, 'window');
    inspectHotspot(world, 'teapot');
    inspectHotspot(world, 'portrait');
    inspectHotspot(world, 'window');
    chooseItem(world, 'fish');
    useSelectedItem(world, 'cat');
    // Biscuit speaks only after the first beam is safely in the jar.
    inspectHotspot(world, 'cat');
  } else if (name === 'beam') {
    inspectHotspot(world, 'window');
    inspectHotspot(world, 'hearth');
    inspectHotspot(world, 'window');
    inspectHotspot(world, 'teapot');
    inspectHotspot(world, 'portrait');
    world.mira.x = 778;
    world.mira.targetX = 778;
  } else if (name === 'win') {
    inspectHotspot(world, 'window');
    inspectHotspot(world, 'hearth');
    inspectHotspot(world, 'window');
    inspectHotspot(world, 'teapot');
    inspectHotspot(world, 'portrait');
    inspectHotspot(world, 'window');
    chooseItem(world, 'fish');
    useSelectedItem(world, 'cat');
    inspectHotspot(world, 'rug');
    inspectHotspot(world, 'window');
    // From the fresh world's twelve, take the same three clicks a player takes.
    for (let clicks = 0; clicks < CLOCK_CLUE_HOUR; clicks += 1) inspectHotspot(world, 'clock');
    chooseItem(world, 'jar');
  }
}

export function stageShot(name) {
  const world = createWorld();
  world.started = true;
  playStory(world, name);
  return world;
}
