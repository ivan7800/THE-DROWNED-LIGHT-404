import test from 'node:test';
import assert from 'node:assert/strict';
import {NEW,beginNight,interact,machineryPlan,machineryStep} from '../src/world.js';
test('first generator start requires materials and a complete local procedure',()=>{
 const s=NEW();s.room='store';assert.equal(machineryPlan(s,'generator'),null);
 s.items=['oil','fuse'];const raw=JSON.stringify(s),p=machineryPlan(s,'generator');
 assert.deepEqual(p.actions,['fuel','fuse','start']);
 assert.equal(machineryStep(p,[],'start').accepted,false);
 let completed=[];for(const a of p.actions)completed=machineryStep(p,completed,a).completed;
 assert.equal(machineryStep(p,completed,'start').complete,true);
 assert.equal(JSON.stringify(s),raw);interact(s,'generator');assert.equal(s.powered,true);
 assert.equal(machineryPlan(s,'generator'),null);
});
test('night repair and refuel are deferred and ordered',()=>{
 const s=NEW();s.room='store';s.signal=true;s.notes=['signal'];beginNight(s);
 s.powered=false;s.lit=false;s.night.events.surge=true;s.night.fuel=10;s.items=['spare','reserve'];
 const raw=JSON.stringify(s);assert.deepEqual(machineryPlan(s,'generator').actions,['fuse','fuel','start']);
 assert.equal(JSON.stringify(s),raw);interact(s,'generator');
 assert.equal(s.night.events.repaired,true);assert.equal(s.night.fuel,75);assert.equal(s.powered,true);
});
test('lens cleaning is only available when supplied and does not change chapter transition',()=>{
 const s=NEW();s.room='lamp';s.powered=true;assert.deepEqual(machineryPlan(s,'lamp').actions,['light']);
 s.signal=true;s.notes=['signal'];s.lit=true;assert.equal(machineryPlan(s,'lamp'),null);
 beginNight(s);s.night.events.fog=true;s.night.lens=35;
 assert.equal(machineryPlan(s,'lamp'),null);s.items=['cloth'];
 const raw=JSON.stringify(s);assert.deepEqual(machineryPlan(s,'lamp').actions,['clean-left','clean-center','clean-right']);
 assert.equal(JSON.stringify(s),raw);interact(s,'lamp');assert.equal(s.night.lens,100);assert.ok(!s.items.includes('cloth'));
});
test('invalid completion arrays cannot skip an operation',()=>{
 const p={actions:['fuel','fuse','start']};assert.deepEqual(machineryStep(p,['bad','fuse'],'start').completed,[]);
});
