import test from 'node:test';
import assert from 'node:assert/strict';
import {propose} from '../plugins/proposals.mjs';
const input={requests:1,limit:2};
test('offline adapter contract, not model quality', async()=>{
  const expected=['Batch A: 1 requests, 2 places',0,'Fits','One batch',{allocated:1,waiting:0},'Draft: 1 allocated, 0 waiting.','Ready for human review'];
  const result=await propose(input,async packet=>JSON.stringify({output:expected[JSON.parse(packet).prior.length]}));
  assert.equal(result.history.length,7);
});
test('reject malformed replies, extra actions and wrong results before handoff',async()=>{
 for(const reply of ['bad','{}','{"output":"publish"}','{"output":"Batch A: 1 requests, 2 places","action":"send"}','x'.repeat(513)]){
   let calls=0;
   await assert.rejects(propose(input,async()=>{calls++;return reply}));
   assert.equal(calls,1);
 }
});
