import { inspectHotspot, useSelectedItem } from './puzzles.js';
import { createWorld } from './world.js';
import { chooseItem } from './inventory.js';

const CLOCK_CLUE_HOUR = 3;

function playStory(world, name) {
  if (name === 'night') {
    inspectHotspot(world, 'window');
  } else if (name === 'beam') {
    inspectHotspot(world, 'teapot');
    inspectHotspot(world, 'portrait');
    world.mira.x = 778;
    world.mira.targetX = 778;
  } else if (name === 'win') {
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
