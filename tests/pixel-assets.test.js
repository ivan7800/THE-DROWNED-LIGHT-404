import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
for(const [name,w,h] of [['dock.png',640,360],['dock-dark.png',640,360],['radio.png',640,360],['elias.png',512,320]])test('pixel art PNG '+name+' dimensions',()=>{
 const b=fs.readFileSync(new URL('../assets/pixel/'+name,import.meta.url));
 assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(b.readUInt32BE(16),w);assert.equal(b.readUInt32BE(20),h);
 if(name==='elias.png')assert.equal(b[25],6,'RGBA sprite atlas required');
});