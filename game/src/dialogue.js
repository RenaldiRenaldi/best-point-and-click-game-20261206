import { foundBeams, setDialogue } from './world.js';

const BISCUIT_LINES = [
  'Mrrp. The cat watches the fish, not you.',
  'One down. The rug smells of sunlight now.',
  'Two down. Tick-tock, little keeper; I heard the clock swallow a spark.',
  'All three! Biscuit purrs a tiny dawn into Mira’s scarf.'
];

const BISCUIT_EXTRA_MEMORIES = {
  fire: 'Biscuit remembers the night the hearth caught: “Warm paws, brave sparks.”',
  tune: 'Biscuit remembers the teapot’s first song: “That was the Sun clearing its throat.”'
};

export function say(world, speaker, text) {
  setDialogue(world, speaker, text);
}

export function biscuitRemembers(world) {
  const count = foundBeams(world);
  if (world.catFed && count === 0 && world.teapotHeard) return BISCUIT_EXTRA_MEMORIES.tune;
  if (world.catFed && count === 0 && world.hearthLit) return BISCUIT_EXTRA_MEMORIES.fire;
  if (world.catFed && count === 0) return 'Biscuit remembers your fish: “A fair trade. Now wake the ember in the hearth.”';
  if (!world.catFed) return BISCUIT_LINES[0];
  return BISCUIT_LINES[Math.min(3, count)];
}

export function beamFoundLine(world, beamIndex) {
  const lines = [
    'A sunbeam slips out from behind the portrait, humming the teapot’s tune.',
    'Biscuit flips the rug. A gold thread curls into the waiting jar.',
    'Three o’clock! The clock opens and releases its sleeping ray.'
  ];
  const line = lines[beamIndex];
  say(world, 'Mira', line);
  if (world.catFed) world.catMemory = foundBeams(world);
  return line;
}

export function wrongUseLine(world, item, target) {
  const lines = [
    'Mira: “That is a brave idea. The cottage declines.”',
    'Biscuit sniffs the offering. “Fish belongs to a cat, not a clock.”',
    'The little jar rattles: it is a jar, not a hat.'
  ];
  const choice = item === 'fish' && target === 'clock' ? lines[1] : (item === 'jar' ? lines[2] : lines[0]);
  say(world, 'Mira', choice);
  return choice;
}
