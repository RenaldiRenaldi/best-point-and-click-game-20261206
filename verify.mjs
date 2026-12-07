// Reproducible rules checks; browser evidence is a separate, mandatory step.
import assert from 'node:assert/strict';
import { createWorld, foundBeams, resetWorld } from './game/src/world.js';
import { handleClick, hitTest, finishAction } from './game/src/input.js';
import { chooseItem } from './game/src/inventory.js';
import { biscuitRemembers } from './game/src/dialogue.js';
import { stageShot } from './game/src/shots.js';

const w=createWorld();
function click(x,y) {
  const response=handleClick(w,x,y);
  if(response?.type==='restart') return response;
  if(response?.type==='inventory') chooseItem(w,response.id);
  if(w.queuedAction) {
    w.mira.x=w.mira.targetX;w.mira.y=w.mira.targetY;
    const action=finishAction(w);
    if(action?.type==='inventory') chooseItem(w,action.id);
  }
  return response;
}
click(600,500);assert(w.started);
click(806,311);assert.match(w.dialogue.text,/teapot/);assert.equal(foundBeams(w),0);
click(307,696);click(1008,267);assert.match(w.dialogue.text,/Fish belongs/);assert.equal(foundBeams(w),0);
assert.equal(w.inventory.selected,null);
click(1022,409);assert.match(w.dialogue.text,/Cold tea/);assert(!w.teapotHeard);
click(303,381);assert(!w.hearthLit);
click(600,173);click(307,696);click(475,519);
const fed=biscuitRemembers(w);
click(303,381);assert(w.hearthLit);const fire=biscuitRemembers(w);
click(600,173);click(1022,409);const tune=biscuitRemembers(w);
assert.equal(new Set([fed,fire,tune]).size,3);
click(806,311);assert.equal(foundBeams(w),1);
click(600,173);assert.equal(w.phase,'night');assert.equal(hitTest(w,600,173).id,'window');
click(600,173);assert.equal(w.phase,'day');click(600,173);
const hungry=biscuitRemembers(createWorld());
assert(w.catFed);assert(w.catMoved);
const one=biscuitRemembers(w);
click(610,535);assert.equal(foundBeams(w),2);const two=biscuitRemembers(w);
for(let i=0;i<3;i++)click(1008,267);
assert.equal(foundBeams(w),3);const three=biscuitRemembers(w);
assert.equal(new Set([hungry,fed,fire,tune,one,two,three]).size,7);
click(143,696);assert(w.won);assert.equal(click(600,540).type,'restart');
resetWorld(w);assert(!w.won);assert(!w.started);assert.equal(foundBeams(w),0);
assert(!w.catFed);assert(!w.hearthLit);assert(!w.teapotHeard);assert.equal(w.inventory.selected,null);
for(const name of ['day','night','beam','win']) {
  assert.deepEqual(stageShot(name),stageShot(name));
}
assert(stageShot('win').won);
console.log('PASS: cold tea, night ember, preserved warmth, wrong use, all 3 beams, 7 cat memories, win/restart, deterministic shots.');
