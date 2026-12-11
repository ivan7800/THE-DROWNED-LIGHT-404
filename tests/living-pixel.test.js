import test from 'node:test';
import assert from 'node:assert/strict';
import {livingFrame} from '../src/art.js';
import {NEW,encodeSave} from '../src/world.js';
test('powered machinery moves and unpowered machinery stops',()=>{
 const s=NEW();s.room='store';
 assert.equal(livingFrame(s,12).rotor,0);
 assert.equal(livingFrame(s,12).meter,0);
 s.powered=true;assert.notEqual(livingFrame(s,1).rotor,livingFrame(s,2).rotor);
 assert.notEqual(livingFrame(s,1).meter,livingFrame(s,2).meter);
});
test('lens highlights only animate when lit',()=>{
 const s=NEW();s.room='lamp';assert.equal(livingFrame(s,2).lens,0);
 s.lit=true;assert.notEqual(livingFrame(s,1).lens,livingFrame(s,2).lens);
});
test('reduced motion is time invariant and disables animated doors',()=>{
 const s=NEW();s.room='hall';s.powered=true;
 assert.deepEqual(livingFrame(s,1,true,{id:'bedDoor',progress:.5}),livingFrame(s,200,true,{id:'bedDoor',progress:1}));
 assert.equal(livingFrame(s,1,true,{id:'bedDoor',progress:.5}).door,null);
});
test('only actual hall portal progress opens a known door, with no save mutation',()=>{
 const s=NEW();s.room='hall';const raw=encodeSave(s);
 assert.equal(livingFrame(s,0).door,null);
 assert.equal(livingFrame(s,0,false,{id:'stairs',progress:1}).door,null);
 assert.equal(livingFrame(s,0,false,{id:'cellarDoor',progress:-1}).door.open,0);
 assert.equal(livingFrame(s,0,false,{id:'cellarDoor',progress:2}).door.open,1);
 assert.ok(livingFrame(s,0,false,{id:'bedDoor',progress:.2}).door.open>0);
 assert.equal(encodeSave(s),raw);
});

test('hall lantern modulation remains bounded and has distinct bright and dim samples',()=>{
 const s=NEW();s.room='hall';
 const values=Array.from({length:120},(_,i)=>livingFrame(s,i/12).light);
 assert.ok(Math.min(...values)>=.44-1e-9);
 assert.ok(Math.max(...values)<=1+1e-9);
 assert.ok(Math.max(...values)-Math.min(...values)>.3);
 assert.notEqual(livingFrame(s,.2).light,livingFrame(s,1.3).light);
});
