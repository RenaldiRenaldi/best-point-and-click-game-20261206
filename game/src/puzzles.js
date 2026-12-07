import { ACTIVE_HOTSPOTS } from './config.js';
import { beamFoundLine, biscuitRemembers, say, wrongUseLine } from './dialogue.js';
import { addBeamToJar } from './inventory.js';
import { foundBeams, setDialogue } from './world.js';

export function activeHotspots(world) {
  return ACTIVE_HOTSPOTS[world.phase];
}

export function turnRoom(world) {
  world.phase = world.phase === 'day' ? 'night' : 'day';
  world.inventory.selected = null;
  const line = world.phase === 'night'
    ? 'Moonlight settles in. Biscuit’s ears wake before the rest of him.'
    : world.hearthLit ? 'Daylight returns. The warmed teapot clears its throat in a familiar key.' : 'Daylight returns. The teapot waits for the hearth’s borrowed warmth.';
  say(world, 'Mira', line);
  return line;
}

export function inspectHotspot(world, id) {
  if (id === 'window') return turnRoom(world);
  if (id === 'teapot') {
    if (world.phase !== 'day') return say(world, 'Mira', 'The teapot is quiet under moonlight. It only whistles for the Sun.');
    if (!world.hearthLit) return say(world, 'Mira', 'Cold tea, cold clue. Biscuit remembers the hearth only catches after moonrise.');
    world.teapotHeard = true;
    return say(world, 'Mira', 'A little tune rises from the teapot. It seems to come from behind that portrait.');
  }
  if (id === 'hearth') {
    if (world.phase !== 'night') return say(world, 'Mira', 'The hearth is banked for the day. Biscuit says the old ember wakes under moonlight.');
    if (world.hearthLit) return say(world, 'Mira', 'The little ember keeps watch. Biscuit has already warmed his whiskers.');
    world.hearthLit = true;
    return say(world, 'Mira', 'A blue ember blooms gold. The teapot will remember this warmth at sunrise.');
  }
  if (id === 'portrait') {
    if (world.phase !== 'day') return say(world, 'Mira', 'The painted sky holds three o’clock. The clock has been waiting for this hour.');
    world.clockClue = true;
    if (!world.beams[0] && !world.teapotHeard) return say(world, 'Mira', 'A painted sky, a small sun. I should listen to the teapot in daylight.');
    if (!world.beams[0] && world.teapotHeard) {
      addBeamToJar(world, 0);
      return beamFoundLine(world, 0);
    }
    return say(world, 'Mira', 'The painted sky holds three o’clock. Perhaps the sleeping clock needs that hour.');
  }
  if (id === 'cat') return say(world, 'Biscuit', biscuitRemembers(world));
  if (id === 'rug') {
    if (!world.catMoved) return say(world, 'Mira', 'The rug is warm, but Biscuit has claimed it. He hunts only when night has softened the room.');
    if (world.beams[1]) return say(world, 'Mira', 'A little paw-shaped hollow marks where the second beam slept.');
    addBeamToJar(world, 1);
    return beamFoundLine(world, 1);
  }
  if (id === 'clock') {
    world.clockClue = true;
    if (!world.beams[2]) {
      world.clockHour = world.clockHour % 12 + 1;
      if (world.clockHour === 3) {
        addBeamToJar(world, 2);
        return beamFoundLine(world, 2);
      }
      return say(world, 'Mira', 'The hands move to ' + world.clockHour + '. The portrait’s painted sky holds three o’clock.');
    }
    return say(world, 'Mira', 'The clock is running again. Every tick is one small promise of morning.');
  }
  return say(world, 'Mira', 'Nothing answers from there.');
}

export function useSelectedItem(world, target) {
  const item = world.inventory.selected;
  if (!item) return false;
  if (item === 'fish' && target === 'cat') {
    if (world.phase !== 'night') {
      setDialogue(world, 'Biscuit', 'Mrrp. Biscuit is a night hunter. The fish can wait for moonrise.');
      world.inventory.selected = null;
      return true;
    }
    if (world.catFed) {
      setDialogue(world, 'Biscuit', 'Biscuit is full. He has already given the rug a thorough pounce.');
      world.inventory.selected = null;
      return true;
    }
    world.catFed = true;
    world.catMoved = true;
    world.catMemory = foundBeams(world);
    world.inventory.selected = null;
    setDialogue(world, 'Biscuit', 'Mrrp! Biscuit pounces after the fish. The rug flips; gold glimmers beneath it.');
    return true;
  }
  wrongUseLine(world, item, target);
  world.inventory.selected = null;
  return true;
}

export function claimBeam(world, index) {
  if (world.beams[index]) return false;
  addBeamToJar(world, index);
  beamFoundLine(world, index);
  return true;
}

export function tryWin(world) {
  if (foundBeams(world) !== 3) return false;
  world.won = true;
  return true;
}
