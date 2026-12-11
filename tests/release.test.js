import test from 'node:test';
import assert from 'node:assert/strict';
import {NEW,encodeSave,decodeSave,SAVE_LIMIT} from '../src/world.js';
test('export roundtrip',()=>assert.deepEqual(decodeSave(encodeSave(NEW())),NEW()));
test('legacy raw save accepted',()=>assert.deepEqual(decodeSave(JSON.stringify(NEW())),NEW()));
test('reject malformed, oversized and incompatible saves',()=>{for(const r of ['null','[]','{',' '.repeat(SAVE_LIMIT+1),JSON.stringify({format:'drowned-light-save',schema:2,state:NEW()}),JSON.stringify({...NEW(),room:'invalid'}),JSON.stringify({...NEW(),x:Infinity})])assert.equal(decodeSave(r),null);});
test('reject invalid export',()=>assert.throws(()=>encodeSave({...NEW(),x:-10}))); 
test('reject inconsistent progression',()=>assert.equal(decodeSave(JSON.stringify({...NEW(),notes:['ghost1']})),null));
test('reject prototype names as rooms',()=>assert.equal(decodeSave(JSON.stringify({...NEW(),room:'__proto__'})),null));
