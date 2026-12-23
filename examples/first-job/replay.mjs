import assert from 'node:assert/strict';
import {dateJob,dateReview} from '../../workflows/date.mjs';
import expected from './expected.json' with {type:'json'};
for (const stale of [true,false]) {
  const result = dateJob(stale);
  console.log(result.notice,result.verdict);
  assert.equal(result.blocked,stale);
  if(stale) assert.throws(()=>dateReview(result,'accept'));
  else assert.deepEqual(result.items.map(x=>x.output),expected);
}
console.log('Stopped before sending.');
