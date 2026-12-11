import test from 'node:test';
import assert from 'node:assert/strict';
import {DEPTH_LAYOUTS,sceneProjection,sceneFoot,sceneWalkable,stepSceneDepth,createSceneTravel} from '../src/art.js';
import {NEW,ROOMS,encodeSave} from '../src/world.js';

test('legacy walk corridor is unblocked throughout the three depth rooms',()=>{
 for(const room of Object.keys(DEPTH_LAYOUTS)){
  for(let x=28;x<=612;x++){const p=sceneFoot(room,x);assert.ok(sceneWalkable(room,p.x,p.y),room+' '+x);}
  let p={x:28,depth:0};for(let k=0;k<100;k++){p=stepSceneDepth(room,p.x,p.depth,6,0);}
  assert.ok(p.x>612,room);assert.ok(Math.abs(p.depth)<.0001,room);
 }
});
test('radio desk blocks rearward movement and diagonal travel slides along it',()=>{
 let p=stepSceneDepth('radio',300,0,0,-160);
 assert.ok(p.blocked);assert.ok(sceneFoot('radio',p.x,p.depth).y>=250);
 const q=stepSceneDepth('radio',p.x,p.depth,-30,-60);
 assert.ok(q.x<p.x);assert.ok(sceneWalkable('radio',sceneFoot('radio',q.x,q.depth).x,sceneFoot('radio',q.x,q.depth).y));
});
test('radio chair blocks crossing from either side without tunnelling',()=>{
 // Approach the chair at a depth where its footprint intersects the route.
 const base=sceneProjection('radio',440),a=stepSceneDepth('radio',440,260-base.y,170,0);
 assert.ok(a.blocked);assert.ok(sceneFoot('radio',a.x,a.depth).x<=475);
 const b=stepSceneDepth('radio',a.x,a.depth,0,50);
 const c=stepSceneDepth('radio',b.x,b.depth,170,0);
 assert.ok(c.x>a.x+80);
});
test('generator crates block walking into the footprint but retain the safe foreground corridor',()=>{
 let p=stepSceneDepth('store',145,0,0,-120);
 assert.ok(p.blocked);assert.ok(sceneFoot('store',p.x,p.depth).y>=355);
 const q=stepSceneDepth('store',145,0,120,0);assert.ok(q.x>250);
});
test('depth is transient, bounded, and portal starts at actual foot position',()=>{
 const s=NEW();s.room='hall';s.x=480;const raw=encodeSave(s);
 let p=stepSceneDepth('hall',s.x,0,0,-300);
 assert.equal(sceneFoot('hall',p.x,p.depth).y,273);
 const item=ROOMS.hall.items.find(i=>i.id==='stairs'),travel=createSceneTravel(s,item,false,p.depth);
 assert.equal(travel.start.y,273);assert.equal(encodeSave(s),raw);
 assert.deepEqual(stepSceneDepth('dock',200,0,6,-5),{x:206,depth:0,blocked:false});
});
