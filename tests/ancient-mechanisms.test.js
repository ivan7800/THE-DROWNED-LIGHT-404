import test from 'node:test';
import assert from 'node:assert/strict';
import {NEW,beginNight,startIsland,solveIsland,finalChoice,turnAncientWheel,ancientAnswer} from '../src/world.js';
test('rotary controls wrap in both directions and reject invalid position counts',()=>{
 assert.equal(turnAncientWheel(9,1,10),0);assert.equal(turnAncientWheel(0,-1,10),9);
 assert.equal(turnAncientWheel(0,-1,4),3);assert.equal(turnAncientWheel(0,1,0),0);
});
test('lock wheels preserve leading zeros and reject invalid input',()=>{
 assert.equal(ancientAnswer('crate',[0,1,7]),'017');
 assert.equal(ancientAnswer('crate',[4,1,7]),'417');
 assert.equal(ancientAnswer('crate',[4,1,10]),null);
 assert.equal(ancientAnswer('crate',[4,1]),null);
});
test('rotary selections map to original answers',()=>{
 assert.equal(ancientAnswer('beacon',[0]),'NORTE');
 assert.equal(ancientAnswer('valve',[1]),'RETORNO');
 assert.equal(ancientAnswer('alignment',[2]),'TIERRA');
 assert.equal(ancientAnswer('alignment',[3]),null);
});
test('mechanical crate and beacon retain clue and prerequisite gates',()=>{
 const s=NEW();s.signal=true;s.notes=['signal'];beginNight(s);s.night.finished=true;startIsland(s);s.room='warehouse';
 assert.equal(solveIsland(s,'crate',ancientAnswer('crate',[4,1,7])),false);
 s.notes.push('manifest');assert.equal(solveIsland(s,'crate',ancientAnswer('crate',[4,1,7])),true);
 s.room='watch';s.notes.push('voices');assert.equal(solveIsland(s,'beacon',ancientAnswer('beacon',[0])),false);
 s.island.bells=true;assert.equal(solveIsland(s,'beacon',ancientAnswer('beacon',[0])),true);
});
test('final rotary mechanisms retain the chapter clue gates',()=>{
 const s=NEW();s.room='archive';s.finale={stage:0,failed:false,ending:null};
 assert.equal(finalChoice(s,'valve',ancientAnswer('valve',[1])),false);
 s.notes.push('mercerLedger');assert.equal(finalChoice(s,'valve',ancientAnswer('valve',[1])),true);
 s.room='observatory';s.finale.stage=3;s.notes.push('alignmentClue');
 assert.equal(finalChoice(s,'alignment',ancientAnswer('alignment',[2])),true);
});
