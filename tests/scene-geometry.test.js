import test from 'node:test';
import assert from 'node:assert/strict';
import {SCENE_LAYOUTS,sceneProjection,sceneAnchor,createSceneTravel,sceneTravelFrame} from '../src/art.js';
import {ROOMS,NEW,encodeSave,decodeSave} from '../src/world.js';
test('every configured walk curve is monotone, continuous and bounded',()=>{
 assert.equal(Object.keys(SCENE_LAYOUTS).length,10);
 for(const [id,layout] of Object.entries(SCENE_LAYOUTS)){
  assert.ok(ROOMS[id],id);assert.equal(layout.walk[0][0],28);assert.equal(layout.walk.at(-1)[0],612);
  let prev=sceneProjection(id,28);
  for(let x=29;x<=612;x++){const next=sceneProjection(id,x);assert.ok(next.x>prev.x,id+' direction');assert.ok(next.x>=0&&next.x<=640&&next.y>=100&&next.y<=356&&next.scale>=.45&&next.scale<=1.5,id);assert.ok(Math.abs(next.y-prev.y)<4&&Math.abs(next.x-prev.x)<4,id+' discontinuity');prev=next;}
 }
});
test('all calibrated object anchors correspond to real world interactions',()=>{
 for(const [id,layout] of Object.entries(SCENE_LAYOUTS)){
  for(const [name,p] of Object.entries(layout.anchors)){
   const item=ROOMS[id].items.find(i=>i.id===name);assert.ok(item,id+':'+name);
   const foot=sceneProjection(id,item.x),anchor=sceneAnchor(id,item);
   assert.ok(Math.abs(foot.x-anchor.x)<=10,id+':'+name);
   assert.ok(anchor.y>=0&&anchor.y<=foot.y,id+':'+name);
   assert.deepEqual(anchor,{x:p[0],y:p[1]});
  }
 }
});
test('path climbs and scales into the distance without mutating logical coordinates',()=>{
 const s=NEW();s.room='path';s.x=550;const raw=encodeSave(s);
 const a=sceneProjection('path',28),b=sceneProjection('path',612);
 assert.ok(a.y-b.y>150);assert.ok(a.scale>b.scale*1.9);assert.equal(s.x,550);
 assert.equal(encodeSave(s),raw);assert.deepEqual(decodeSave(raw),s);
});
test('hall doors and staircase use distinct visual positions, in original logical order',()=>{
 const ids=['bedDoor','rules','kitchenDoor','cellarDoor','stairs'],expected=[91,177,255,369,493];
 for(let k=0;k<ids.length;k++){const i=ROOMS.hall.items.find(x=>x.id===ids[k]);assert.equal(sceneProjection('hall',i.x).x,expected[k]);assert.equal(sceneAnchor('hall',i).x,expected[k]);}
});
test('unpainted rooms and missing images retain old coordinates',()=>{
 assert.deepEqual(sceneProjection('crypt',200),{x:200,y:289,scale:1});
 assert.deepEqual(sceneProjection('hall',285,false),{x:285,y:289,scale:1});
 assert.deepEqual(sceneProjection('hall',NaN,false),{x:28,y:289,scale:1});
});

test('hall portals traverse continuously and leave the save unchanged until the action commits',()=>{
 for(const id of ['bedDoor','kitchenDoor','cellarDoor','stairs']){
  const item=ROOMS.hall.items.find(i=>i.id===id),s=NEW();s.room='hall';s.x=item.x;
  const raw=encodeSave(s);let tr=createSceneTravel(s,item),last=tr.start,frames=0;
  assert.ok(tr);assert.equal(createSceneTravel(s,item,true),null);
  while(!tr.done&&frames++<40){tr=sceneTravelFrame(tr,.05);assert.ok(Math.abs(tr.visual.y-last.y)<15);assert.ok(Math.abs(tr.visual.x-last.x)<15);last=tr.visual;}
  assert.ok(tr.done);assert.equal(tr.elapsed,tr.seconds);assert.equal(encodeSave(s),raw);
  assert.ok(tr.visual.y<tr.start.y);
  if(id==='stairs'){assert.ok(tr.visual.y<180);assert.ok(tr.visual.x>tr.start.x);assert.ok(tr.visual.scale<1);}
 }
});
test('radio and generator scales increase while the feet remain on the foreground floor',()=>{
 for(const id of ['radio','store']){const foot=sceneProjection(id,300);assert.ok(foot.scale>=1.4);assert.ok(foot.y>=330&&foot.y<=350);}
});
