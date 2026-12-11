import test from 'node:test';
import assert from 'node:assert/strict';
import {render} from '../src/art.js';
import {NEW,ROOMS} from '../src/world.js';
function recorder(){const ops=[];const c={ops};for(const f of ['fillRect','beginPath','moveTo','lineTo','closePath','fill','save','restore','translate','scale'])c[f]=(...args)=>ops.push([f,...args]);for(const f of ['createLinearGradient','createRadialGradient'])c[f]=(...args)=>{ops.push([f,...args]);return {addColorStop(...v){ops.push(v)}}};return c;}
function frame(id,t,moving,reduce){let s=NEW();s.room=id;s.x=320;s.lit=true;s.powered=true;let c=recorder();render(c,ROOMS[id],s,t,1,moving,reduce);return c.ops;}
test('cinematic renderer does not mutate progression in any room',()=>{for(const [id,room] of Object.entries(ROOMS)){let s=NEW();s.room=id;const before=JSON.stringify(s);render(recorder(),room,s,2.4,1,true,false);assert.equal(JSON.stringify(s),before);}});
test('sanctuary art is stable with reduced motion',()=>assert.deepEqual(frame('sanctuary',1,false,true),frame('sanctuary',9,false,true)));
test('coastal animation changes draw commands over time',()=>assert.notDeepEqual(frame('dock',1,false,false),frame('dock',2,false,false)));
test('actor has differentiated movement frames',()=>assert.notDeepEqual(frame('sanctuary',.1,true,false),frame('sanctuary',.2,true,false)));
