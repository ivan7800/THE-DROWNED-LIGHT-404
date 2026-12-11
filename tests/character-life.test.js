import test from 'node:test';
import assert from 'node:assert/strict';
import {NEW,ROOMS,interact,encodeSave} from '../src/world.js';
import {createCharacterGesture,stepCharacterGesture,characterGesturePose} from '../src/art.js';
test('pickup gesture previews without mutating original state and completes within its duration',()=>{
 const s=NEW();s.room='path';s.x=370;const raw=encodeSave(s),item=ROOMS.path.items.find(i=>i.id==='oil'),probe=JSON.parse(JSON.stringify(s)),result=interact(probe,item.id);
 let g=createCharacterGesture(s,item,probe,result);assert.equal(g.kind,'pickup');assert.equal(encodeSave(s),raw);
 let n=0;while(!g.done&&n++<30)g=stepCharacterGesture(g,.05);
 assert.ok(g.done);assert.equal(g.elapsed,g.seconds);assert.equal(encodeSave(s),raw);
 interact(s,item.id);assert.ok(s.items.includes('oil'));
});
test('failed actions and reduced motion do not defer feedback',()=>{
 const s=NEW();s.room='radio';s.x=300;const item=ROOMS.radio.items.find(i=>i.id==='radio'),probe=JSON.parse(JSON.stringify(s)),result=interact(probe,item.id);
 assert.equal(createCharacterGesture(s,item,probe,result),null);
 s.powered=true;s.lit=true;const p=JSON.parse(JSON.stringify(s)),r=interact(p,item.id);
 assert.equal(createCharacterGesture(s,item,p,r,true),null);
 assert.equal(createCharacterGesture(s,item,p,r).kind,'tune');
});
test('repair and lens gesture poses are bounded and transient',()=>{
 const s=NEW();s.room='store';s.items=['oil','fuse'];s.x=420;
 const item=ROOMS.store.items.find(i=>i.id==='generator'),p=JSON.parse(JSON.stringify(s)),r=interact(p,item.id);
 let g=createCharacterGesture(s,item,p,r);assert.equal(g.kind,'repair');
 for(let i=0;i<20;i++){g=stepCharacterGesture(g,.05);const pose=characterGesturePose(g);assert.ok(pose.lean>=0&&pose.lean<=.18&&pose.reach>=0&&pose.reach<=1);}
 assert.ok(!s.powered);assert.equal(g.done,true);
});
