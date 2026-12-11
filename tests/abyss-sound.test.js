import test from 'node:test';
import assert from 'node:assert/strict';
import {NEW,beginNight,abyssSoundscape} from '../src/world.js';
test('coast and interior sound layers follow room and weather',()=>{
 const s=NEW();s.room='dock';s.island={minutes:180};const a=abyssSoundscape(s);
 assert.ok(a.wave>0&&a.rain>0&&a.storm);assert.equal(a.surface,'shore');
 s.room='hall';const b=abyssSoundscape(s);
 assert.equal(b.wave,0);assert.ok(b.rain<a.rain);assert.equal(b.storm,false);assert.equal(b.surface,'wood');
});
test('machinery hum is powered and room specific',()=>{
 const s=NEW();s.room='store';assert.equal(abyssSoundscape(s).machine,0);
 s.powered=true;assert.ok(abyssSoundscape(s).machine>0);
 s.room='hall';assert.equal(abyssSoundscape(s).machine,0);
});
test('contact raises tension, heartbeat and ducks music without modifying state',()=>{
 const s=NEW();s.room='crypt';s.x=400;s.presence={stage:1,entityX:440,awareness:60,lantern:false,hidden:false,finished:false,failed:false};
 const raw=JSON.stringify(s),a=abyssSoundscape(s);
 assert.equal(a.tension,1);assert.equal(a.heartbeat,true);assert.ok(a.beatInterval<.6);assert.ok(a.musicGain<.5);assert.equal(JSON.stringify(s),raw);
 s.presence.lantern=true;assert.equal(abyssSoundscape(s).heartbeat,false);
});
test('running and exhaustion increase breathing, darkness contributes tension',()=>{
 const s=NEW();assert.equal(abyssSoundscape(s).breath,0);
 assert.ok(abyssSoundscape(s,'run').breath>.5);
 assert.ok(abyssSoundscape(s,'idle',10).breath>.5);
 beginNight(s);s.night.dark=150;assert.ok(abyssSoundscape(s).tension>.8);
});
test('hidden listener and inactive final hazards stay calm',()=>{
 const s=NEW();s.room='cistern';s.x=400;s.presence={stage:2,entityX:440,awareness:90,lantern:false,hidden:true,finished:false,failed:false};
 assert.equal(abyssSoundscape(s).quiet,true);assert.equal(abyssSoundscape(s).heartbeat,false);
 s.presence=null;s.room='gallery';s.finale={stage:1,phase:8,failed:false,ending:null};
 assert.equal(abyssSoundscape(s).heartbeat,true);s.finale.stage=2;assert.equal(abyssSoundscape(s).heartbeat,false);s.finale.stage=1;s.finale.failed=true;assert.equal(abyssSoundscape(s).heartbeat,false);
});
