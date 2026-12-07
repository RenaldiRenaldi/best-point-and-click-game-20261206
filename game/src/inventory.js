import { HOTSPOTS } from './config.js';
import { foundBeams, setDialogue } from './world.js';

export function inventoryHit(x, y) {
  if (Math.hypot(x - HOTSPOTS.jar.x, y - HOTSPOTS.jar.y) < HOTSPOTS.jar.radius) return 'jar';
  if (Math.hypot(x - HOTSPOTS.fish.x, y - HOTSPOTS.fish.y) < HOTSPOTS.fish.radius) return 'fish';
  return null;
}

export function chooseItem(world, item) {
  if (!item) return false;
  if (item === 'jar') {
    if (foundBeams(world) === 3) {
      world.won = true;
      setDialogue(world, 'Mira', 'The jar catches its breath. The Sun remembers how to rise!');
    } else {
      setDialogue(world, 'Mira', 'The jar is still light. Three beams, then home.');
    }
    world.inventory.selected = null;
    return true;
  }
  if (item === 'fish') {
    world.inventory.selected = world.inventory.selected === 'fish' ? null : 'fish';
    setDialogue(world, 'Mira', world.inventory.selected ? 'Biscuit hunts after moonrise. The fish is ready.' : 'The fish can wait in my pocket.');
    return true;
  }
  return false;
}

export function addBeamToJar(world, index) {
  if (world.beams[index]) return false;
  world.beams[index] = true;
  world.inventory.jar = true;
  world.catMemory = foundBeams(world);
  return true;
}

export function inventoryCount(world) {
  return foundBeams(world);
}
