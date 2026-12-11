import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
for(const [name,w,h] of [['dock.png',640,360],['dock-dark.png',640,360],['radio.png',640,360],['elias.png',512,320],["path.png",640,360],["path-dark.png",640,360],["hall.png",640,360],["store.png",640,360],["lamp.png",640,360],["lamp-dark.png",640,360],["bedroom.png",640,360],["cellar.png",640,360],["chapel.png",640,360],["kitchen.png",640,360]])test('pixel art PNG '+name+' dimensions',()=>{
 const b=fs.readFileSync(new URL('../assets/pixel/'+name,import.meta.url));
 assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(b.readUInt32BE(16),w);assert.equal(b.readUInt32BE(20),h);
 if(name==='elias.png')assert.equal(b[25],6,'RGBA sprite atlas required');
});
import {createHash} from 'node:crypto';
const expected={"bedroom.png":"c68d43ca1a08d89af257daf2d3fc42f51b43353e825294f733a28178799e6e8a","cellar.png":"9e1fbec10550d4400d9581c0e7c986d5f8d91b051f05ff587c675d41bfb9d1df","chapel.png":"fb35a35e433d791791c8935e7d625c22f0ecb474741e9e1e85e8082524209941","kitchen.png":"8da1da582946ca4cb15017d5165d34d12cda878703057cec4a13d1518e16e54e","dock-dark.png":"b00f0c8edd9316564f1f9e23c65376c0f35e7ca878a6206d6187e4db6efdbe9e","dock.png":"7b2fb596822ae84ec66423b11cf3577be91d0053058db834e805e3d5832cfb46","hall.png":"9fc652d50300dbbdf9658ad8c6760e5db7b734bb4355c44cc853beebcc36e427","lamp-dark.png":"500a5c928abcfb6ea2637fc137600714e38b3a030fdea2d2bfe230200d36c750","lamp.png":"c991ac2ecb5e4fc9f433004205fe94ca300df0fa1d0c43e1a21332142278567d","path-dark.png":"0125f08ed409d9ffd2f13413eca8a5227e131f6f455773b4f15ac991e75b7fa0","path.png":"dfc5d07b9bf48d68329115cefcd90dcd157297b20b521f840646b7d13e417531","store.png":"1272f016c924898e35577371845a105a6210441a3b627e03ff6bfe986d3cbcc7","elias.png":"cc84ee017ff9e4cb2d005093e8d71f44dc9aa7e1849469b4346fb9d35f56b9f5","radio.png":"e66a5b7e0c9f0ca9246ccfb68b0ebac32f6bf35dad54196ebd0d560f11b43453"};
for(const [name,sha] of Object.entries(expected))test('exact delivered PNG checksum '+name,()=>{assert.equal(createHash('sha256').update(fs.readFileSync(new URL('../assets/pixel/'+name,import.meta.url))).digest('hex'),sha);});
