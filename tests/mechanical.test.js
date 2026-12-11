import test from 'node:test';
import assert from 'node:assert/strict';
import {NEW,radioInstrument,bellSequence,tune,solveIsland,beginNight,startIsland} from '../src/world.js';
test('radio instrument strength increases toward exact canonical frequency without mutating state',()=>{
 const s=NEW();s.room='radio';s.items=['oil','fuse'];s.powered=true;s.lit=true;const raw=JSON.stringify(s);
 assert.equal(radioInstrument(s,1800).strength,0);
 assert.equal(radioInstrument(s,1880).strength,78);
 assert.equal(radioInstrument(s,1891).locked,true);
 assert.equal(radioInstrument(s,'').locked,false);
 assert.equal(radioInstrument(s,1891.1).frequency,null);
 assert.equal(JSON.stringify(s),raw);assert.equal(tune(s,1891),true);
});
test('night signal needs echo and initial signal needs power',()=>{
 const s=NEW();s.room='radio';assert.equal(radioInstrument(s,1891).available,false);
 s.items=['oil','fuse'];s.notes=['signal'];s.signal=true;beginNight(s);
 assert.equal(radioInstrument(s,1742).locked,false);s.night.events.echo=true;
 assert.equal(radioInstrument(s,1742).locked,true);assert.equal(tune(s,1742),true);
});
test('bell sequence is bounded and commits only through the original puzzle',()=>{
 const s=NEW();s.items=['oil','fuse'];s.notes=['signal','parish'];s.signal=true;beginNight(s);s.night.finished=true;startIsland(s);s.room='chapel';
 let q=[];for(const x of ['BAJO','BAD','ALTO','BAJO','ALTO'])q=bellSequence(q,x);
 assert.deepEqual(q,['BAJO','ALTO','BAJO']);assert.equal(s.island.bells,false);
 assert.equal(solveIsland(s,'bells','ALTO BAJO ALTO'),false);
 assert.equal(solveIsland(s,'bells',q.join(' ')),true);
});
