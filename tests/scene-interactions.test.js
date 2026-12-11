import test from 'node:test';
import assert from 'node:assert/strict';
import {DEPTH_LAYOUTS,sceneApproach,sceneInteraction,sceneNearestItem,sceneProjection,sceneWalkable,stepSceneDepth} from '../src/art.js';
import {NEW,ROOMS,encodeSave} from '../src/world.js';
test('every configured interaction approach is walkable and reachable from the default path',()=>{
 for(const room of Object.keys(DEPTH_LAYOUTS))for(const item of ROOMS[room].items){
  const s=NEW();s.room=room;s.x=item.x;
  const t=sceneApproach(room,item),base=sceneProjection(room,item.x);
  assert.ok(sceneWalkable(room,t.x,t.y),room+':'+item.id);
  const moved=stepSceneDepth(room,item.x,0,0,t.y-base.y);
  assert.ok(sceneInteraction(s,item,moved.depth).near,room+':'+item.id);
 }
});
test('radio cannot be used from the foreground just because horizontal coordinates agree',()=>{
 const s=NEW();s.room='radio';s.x=300;const item=ROOMS.radio.items.find(i=>i.id==='radio');
 assert.equal(sceneInteraction(s,item,0).near,false);
 assert.equal(sceneInteraction(s,item,0).direction,'↑');
 assert.equal(sceneNearestItem(s,ROOMS.radio,0),undefined);
 assert.equal(sceneNearestItem(s,ROOMS.radio,-52).id,'radio');
 assert.equal(sceneInteraction(s,item,0,false).near,true);
});
test('generator approach requires depth but keeps accessible material pickups',()=>{
 const s=NEW();s.room='store';s.x=420;
 assert.equal(sceneNearestItem(s,ROOMS.store,0),undefined);
 assert.equal(sceneNearestItem(s,ROOMS.store,-48).id,'generator');
 s.x=180;assert.equal(sceneNearestItem(s,ROOMS.store,0).id,'fuse');
 s.items.push('fuse');assert.equal(sceneNearestItem(s,ROOMS.store,0),undefined);
});
test('hall doors remain reachable along original path and no save data is added',()=>{
 const s=NEW();s.room='hall';s.x=480;const raw=encodeSave(s);
 assert.equal(sceneNearestItem(s,ROOMS.hall,0).id,'stairs');
 assert.equal(sceneNearestItem(s,ROOMS.hall,35),undefined);
 assert.equal(encodeSave(s),raw);
});
