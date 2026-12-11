import test from 'node:test';
import assert from 'node:assert/strict';
import {NEW,presenceTick,presenceFeedback,presenceNoise} from '../src/world.js';
function encounter(stage,room,lantern=false,awareness=0){
 const s=NEW();s.room=room;s.x=200;s.presence={stage,entityX:440,awareness,lantern,finished:false,failed:false,hidden:false,clarity:100};return s;
}
test('listener distinguishes crouching, walking and running without changing old default',()=>{
 const values=[];
 for(const gait of ['crouch','walk','run']){
  const s=encounter(2,'cistern');presenceTick(s,.1,true,gait);values.push(s.presence.awareness);
 }
 assert.ok(values[0]<values[1]&&values[1]<values[2]);
 const s=encounter(2,'cistern');presenceTick(s,.1,true);assert.equal(s.presence.awareness,values[1]);
 assert.equal(presenceNoise('invalid'),26);
});
test('listener still responds to light, silence and hiding',()=>{
 const s=encounter(2,'cistern',true,20);presenceTick(s,.1,true,'crouch');assert.equal(s.presence.awareness,22.6);
 s.presence.lantern=false;presenceTick(s,.1,false);assert.ok(s.presence.awareness<22.6);
 s.presence.hidden=true;const a=s.presence.awareness;presenceTick(s,.1,false);assert.ok(s.presence.awareness<a);
});
test('direction and contact readout agree with actual encounter rules',()=>{
 for(const [stage,room,lantern,awareness,range] of [[1,'crypt',false,0,105],[2,'cistern',false,36,85],[3,'refuge',true,0,135]]){
  const s=encounter(stage,room,lantern,awareness);s.x=440-range+1;
  const raw=JSON.stringify(s),f=presenceFeedback(s);
  assert.equal(f.state,'contact');assert.equal(f.side,'right');assert.equal(f.range,range);
  assert.ok(f.pan>=0&&f.pan<=1);assert.equal(JSON.stringify(s),raw);
  s.x=440+range;assert.equal(presenceFeedback(s).contact,false);assert.equal(presenceFeedback(s).side,'left');
 }
});
test('safe and inactive encounters report the correct state',()=>{
 const s=encounter(1,'crypt',true);assert.equal(presenceFeedback(s).state,'repelled');
 s.room='cistern';s.presence.stage=2;s.presence.hidden=true;s.presence.lantern=false;
 assert.equal(presenceFeedback(s).state,'hidden');
 s.presence.finished=true;assert.equal(presenceFeedback(s),null);
});
