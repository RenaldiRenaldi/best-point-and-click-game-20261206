import { inspectHotspot, useSelectedItem } from './puzzles.js';
import { createWorld } from './world.js';
import { chooseItem } from './inventory.js';

function getBeam(world, phase, id) {
  world.phase = phase;
  inspectHotspot(world, id);
}

function playStory(world, name) {
  if (name === 'night') {
    world.phase = 'night';
    world.dialogue = { speaker: 'Mira', text: 'Moonlight settles in. Biscuit’s ears wake before the rest of him.' };
  } else if (name === 'beam') {
    inspectHotspot(world, 'teapot');
    inspectHotspot(world, 'portrait');
    world.mira.x = 778;
    world.mira.targetX = 778;
  } else if (name === 'win') {
    inspectHotspot(world, 'teapot');
    inspectHotspot(world, 'portrait');
    world.phase = 'night';
    world.inventory.selected = 'fish';
    useSelectedItem(world, 'cat');
    getBeam(world, 'night', 'rug');
    world.phase = 'day';
    world.clockHour = 2;
    getBeam(world, 'day', 'clock');
    chooseItem(world, 'jar');
  }
}

export function stageShot(name) {
  const world = createWorld();
  world.started = true;
  playStory(world, name);
  return world;
}
