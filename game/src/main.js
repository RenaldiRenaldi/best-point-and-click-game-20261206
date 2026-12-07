import { HEIGHT, WIDTH } from './config.js';
import { chooseItem } from './inventory.js';
import { currentCursor, finishAction, handleClick, updateHover } from './input.js';
import { paint } from './render.js';
import { stageShot } from './shots.js';
import { createWorld, resetWorld } from './world.js';

const canvas = document.querySelector('#game');
const context = canvas.getContext('2d');
const query = new URLSearchParams(location.search);
const shotName = query.get('shot');
const world = shotName ? stageShot(shotName) : createWorld();
let previous = performance.now();

function pointFromEvent(event) {
  const bounds = canvas.getBoundingClientRect();
  return { x: (event.clientX - bounds.left) * WIDTH / bounds.width, y: (event.clientY - bounds.top) * HEIGHT / bounds.height };
}

function onPointerMove(event) {
  const point = pointFromEvent(event);
  updateHover(world, point.x, point.y);
  canvas.style.cursor = world.hover ? (world.hover.cursor === 'eye' ? 'help' : 'pointer') : 'default';
}

function onPointerDown(event) {
  const point = pointFromEvent(event);
  const action = handleClick(world, point.x, point.y);
  if (action && action.type === 'restart') {
    resetWorld(world);
    return;
  }
  if (action && action.type === 'inventory') chooseItem(world, action.id);
}

canvas.addEventListener('pointermove', onPointerMove);
canvas.addEventListener('pointerdown', onPointerDown);
window.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') world.started = true;
  if (event.key === 'Escape') world.inventory.selected = null;
  if (event.key.toLowerCase() === 'r') resetWorld(world);
});

function moveMira(delta) {
  const mira = world.mira;
  const distance = mira.targetX - mira.x;
  const vertical = mira.targetY - mira.y;
  const length = Math.hypot(distance, vertical);
  if (length < 2) {
    mira.x = mira.targetX;
    mira.y = mira.targetY;
    if (mira.walking) {
      mira.walking = false;
      const action = finishAction(world);
      if (action && action.type === 'inventory') chooseItem(world, action.id);
    }
    return;
  }
  mira.walking = true;
  const travel = Math.min(length, delta * 720);
  mira.x += distance / length * travel;
  mira.y += vertical / length * travel;
}

function frame(now) {
  const delta = Math.min(0.04, Math.max(0, (now - previous) / 1000));
  previous = now;
  world.pulse += delta;
  moveMira(delta);
  paint(context, world, currentCursor(world));
  requestAnimationFrame(frame);
}

paint(context, world, currentCursor(world));
requestAnimationFrame(frame);

Object.defineProperty(window, '__cottage', { get: () => JSON.parse(JSON.stringify(world)) });
