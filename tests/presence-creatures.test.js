import test from 'node:test';
import assert from 'node:assert/strict';
import {presenceCreatureFrame} from '../src/art.js';
import {NEW} from '../src/world.js';
function encounter(stage,room,lantern=false,awareness=0){
 const s=NEW();s.room=room;s.x=200;s.presence={stage,entityX:440,awareness,lantern,finished:false,failed:false,clarity:100};return s;
}
test('three creatures map to their existing encounter rooms and authoritative entity position',()=>{
 for(const [stage,room,kind] of [[1,'crypt','warden'],[2,'cistern','listener'],[3,'refuge','mimic']]){
  const s=encounter(stage,room),raw=JSON.stringify(s),f=presenceCreatureFrame(s,1);
  assert.equal(f.kind,kind);assert.equal(f.x,440);assert.equal(f.y,288);assert.equal(f.facing,-1);
  assert.equal(JSON.stringify(s),raw);
 }
});
test('creature visual states follow the existing light and awareness rules',()=>{
 assert.equal(presenceCreatureFrame(encounter(1,'crypt',true),1).frightened,true);
 assert.equal(presenceCreatureFrame(encounter(1,'crypt',true),1).active,false);
 assert.equal(presenceCreatureFrame(encounter(2,'cistern',false,35),1).active,false);
 assert.equal(presenceCreatureFrame(encounter(2,'cistern',false,36),1).active,true);
 assert.equal(presenceCreatureFrame(encounter(3,'refuge',true),1).active,true);
 assert.equal(presenceCreatureFrame(encounter(3,'refuge',false),1).active,false);
});
test('inactive encounters and reduced motion render predictably',()=>{
 const s=encounter(1,'crypt');
 assert.deepEqual(presenceCreatureFrame(s,1,true),presenceCreatureFrame(s,10,true));
 assert.notEqual(presenceCreatureFrame(s,1).phase,presenceCreatureFrame(s,10).phase);
 s.presence.failed=true;assert.equal(presenceCreatureFrame(s,1),null);
 s.presence.failed=false;s.room='hall';assert.equal(presenceCreatureFrame(s,1),null);
});
