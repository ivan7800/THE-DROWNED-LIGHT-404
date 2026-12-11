import test from 'node:test';
import assert from 'node:assert/strict';
import {rebornIllustration,rebornActorFrame,rebornBackdrop,REBORN_ROOMS} from '../src/art.js';
import {ROOMS,NEW} from '../src/world.js';
const ids=REBORN_ROOMS;
test('forty unique complete SVG scene assets, all mapped to real rooms',()=>{
 const images=ids.map(id=>{assert.ok(ROOMS[id]);const svg=rebornIllustration(id);assert.ok(svg.startsWith('<svg'));assert.ok(svg.endsWith('</svg>'));assert.ok(svg.includes('width="640"'));assert.ok(!svg.includes('NaN'));return svg;});
 assert.equal(new Set(images).size,40);assert.deepEqual([...ids].sort(),Object.keys(ROOMS).sort());assert.equal(rebornIllustration('unknown'),null);
});
test('twelve distinct actor frames, bounded frame index',()=>{
 const frames=Array.from({length:12},(_,i)=>rebornActorFrame(i));
 assert.equal(new Set(frames).size,12);assert.equal(rebornActorFrame(12),frames[0]);assert.equal(rebornActorFrame(-1),frames[11]);
 for(const f of frames){assert.ok(f.endsWith('</svg>'));assert.ok(!f.includes('NaN'));}
});
test('no Image or canvas drawImage means safe legacy renderer fallback',()=>{
 const state=NEW();assert.equal(rebornBackdrop({},ROOMS.dock,state,0,false),false);
});
