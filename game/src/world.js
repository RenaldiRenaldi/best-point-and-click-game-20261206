export function createWorld() {
  return {
    started: false, // The title is a real first-run screen; shot scenes enter play.
    phase: 'day',
    beams: [false, false, false],
    catFed: false,
    catMoved: false,
    catMemory: 0,
    teapotHeard: false,
    hearthLit: false, // A banked ember wakes only at night; its warmth survives dawn.
    clockClue: false,
    clockHour: 12,
    inventory: { jar: true, fish: true, selected: null },
    mira: { x: 596, y: 539, targetX: 596, targetY: 539, walking: false },
    queuedAction: null,
    dialogue: { speaker: 'Mira', text: 'The Sun has nodded off. Three warm notes are still hiding here.' },
    won: false,
    hover: null,
    pulse: 0
  };
}

export function setDialogue(world, speaker, text) {
  world.dialogue = { speaker: speaker, text: text };
}

export function foundBeams(world) {
  return world.beams.filter(Boolean).length;
}

export function resetWorld(world) {
  const fresh = createWorld();
  Object.keys(world).forEach(function (key) { delete world[key]; });
  Object.assign(world, fresh);
  return world;
}
