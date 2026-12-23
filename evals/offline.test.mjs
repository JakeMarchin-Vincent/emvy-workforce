import test from 'node:test';
import assert from 'node:assert/strict';
import {run,review,team} from '../workflows/run.mjs';
import {dateJob,dateReview} from '../workflows/date.mjs';
import {assurance} from '../tools/batch.mjs';
import input from '../examples/first-job/input.json' with {type:'json'};
import '../examples/first-job/replay.mjs';
const expected=['Batch A: 12 requests, 8 places',4,'Above capacity','Keep a waiting list',{allocated:8,waiting:4},'Draft: 8 allocated, 4 waiting.','Ready for human review'];
team.agents.forEach((a,i)=>test(`${a.name}: ${a.skill}`,()=>{
  const good=run(input), changed=structuredClone(good);
  assert.equal(a.ao.length,15);
  assert.deepEqual(good.items[i].output,expected[i]);
  changed.items[i].output='wrong';
  assert.throws(()=>review(changed,'accept'));
}));
test('all supported counts conserve demand',()=>{
  for(let requests=1;requests<=99;requests++) for(let limit=1;limit<=99;limit++) {
    const r=run({requests,limit}); const {allocated,waiting}=r.items[4].output;
    assert(!r.blocked && allocated<=limit && allocated+waiting===requests && waiting===Math.max(0,requests-limit));
  }
});
test('block then repair',()=>{
  const bad=run(input,true);
  assert.equal(bad.verdict,'Blocked: over capacity');
  assert.throws(()=>review(bad,'accept'));
  assert.equal(review(run(input),'accept').externalAction,false);
  assert.equal(assurance(input,{allocated:8,waiting:4},'send now'),'Blocked: wrong notice');
  assert.throws(()=>review(run(input),'send'));
});
test('reject bad shape and actions',()=>{
 for(const v of [null,{},0,-1,'1',100,1.5,NaN]) assert.throws(()=>run({...input,requests:v}));
 assert.throws(()=>run({...input,action:'publish'}));
});
test('date revision',()=>{
 assert.throws(()=>dateReview(dateJob(true),'accept'));
 const altered=dateJob(); altered.input.current='2032-05-04';
 assert.throws(()=>dateReview(altered,'accept'));
 assert.equal(dateReview(dateJob(),'return').externalAction,false);
 assert.equal(dateJob().notice,'Draft: Repair class on 2032-05-11.');
});
