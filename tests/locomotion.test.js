import test from 'node:test';
import assert from 'node:assert/strict';
import {createLocomotion,stopLocomotion,stepLocomotion,NEW,encodeSave,decodeSave} from '../src/world.js';
function simulate(input,frames,m=createLocomotion(),terrain=1){
 let distance=0;for(let i=0;i<frames;i++){m=stepLocomotion(m,input,.05,terrain);distance+=m.distance;}return {m,distance};
}
test('walk accelerates and settles at legacy walking speed',()=>{
 const first=stepLocomotion(createLocomotion(),{direction:1},.05);
 assert.ok(first.velocity>0&&first.velocity<112);
 const walk=simulate({direction:1},20);assert.equal(walk.m.velocity,112);assert.ok(walk.distance>100&&walk.distance<112);
 const stop=stepLocomotion(walk.m,{direction:0},.05);assert.equal(stop.velocity,0);assert.ok(stop.distance<3);
 assert.equal(stopLocomotion(walk.m).velocity,0);
});
test('sprint is faster, drains resistance and exhausts into walk',()=>{
 const walk=simulate({direction:1},20),run=simulate({direction:1,run:true},20);
 assert.ok(run.distance>walk.distance*1.5);assert.ok(run.m.stamina<100);assert.equal(run.m.gait,'run');
 const tired=simulate({direction:1,run:true},85).m;assert.equal(tired.exhausted,true);
 assert.equal(tired.gait,'walk');assert.ok(tired.stamina<28);
 const rest=simulate({direction:0},40,tired).m;
 assert.ok(rest.stamina>=28);
 assert.equal(stepLocomotion(rest,{direction:1,run:true},.05).gait,'run');
});
test('crouch takes precedence, reduces travel and regenerates stamina',()=>{
 const m={...createLocomotion(),stamina:50};
 const low=simulate({direction:-1,run:true,crouch:true},20,m);
 assert.equal(low.m.gait,'crouch');assert.equal(low.m.velocity,-62);assert.ok(low.distance>-62&&low.distance<-55);assert.ok(low.m.stamina>50);
 assert.equal(stepLocomotion(low.m,{direction:0,crouch:true},.05).gait,'crouch');
});
test('terrain, bounded frame time and reversal remain finite',()=>{
 assert.equal(simulate({direction:1},20,createLocomotion(),.72).m.velocity,112*.72);
 const run=simulate({direction:1,run:true},20).m;
 const next=stepLocomotion(run,{direction:-1},10);
 assert.ok(next.velocity<run.velocity);assert.ok(Math.abs(next.distance)<10);assert.ok(next.phase>=0&&next.phase<12);
 assert.equal(stepLocomotion(run,{direction:1},NaN).distance,0);
});
test('transient locomotion leaves original save schema untouched',()=>{
 const original=NEW(),raw=encodeSave(original);simulate({direction:1,run:true},100);
 assert.equal(encodeSave(original),raw);assert.deepEqual(decodeSave(raw),original);assert.equal(Object.hasOwn(original,'stamina'),false);
});
