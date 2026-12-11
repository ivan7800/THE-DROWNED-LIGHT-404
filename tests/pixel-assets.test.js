import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
for(const [name,w,h] of [['dock.png',640,360],['dock-dark.png',640,360],['radio.png',640,360],['elias.png',512,320]])test('pixel art PNG '+name+' dimensions',()=>{
 const b=fs.readFileSync(new URL('../assets/pixel/'+name,import.meta.url));
 assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(b.readUInt32BE(16),w);assert.equal(b.readUInt32BE(20),h);
 if(name==='elias.png')assert.equal(b[25],6,'RGBA sprite atlas required');
});
import {createHash} from 'node:crypto';
const expected={'dock-dark.png':'d9a02371554bbf917a3b964c59327d1e7e1075771ffdd019eba098b0d13b6dfb','dock.png':'5496fe1e8829173e9f48b58dafcece8b410515a55c5b2d47021349005fd6a7f8','elias.png':'cc84ee017ff9e4cb2d005093e8d71f44dc9aa7e1849469b4346fb9d35f56b9f5','radio.png':'e66a5b7e0c9f0ca9246ccfb68b0ebac32f6bf35dad54196ebd0d560f11b43453'};
for(const [name,sha] of Object.entries(expected))test('exact delivered PNG checksum '+name,()=>{assert.equal(createHash('sha256').update(fs.readFileSync(new URL('../assets/pixel/'+name,import.meta.url))).digest('hex'),sha);});
