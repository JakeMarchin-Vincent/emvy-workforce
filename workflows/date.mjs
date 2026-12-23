import timetable from '../examples/first-job/timetable.json' with {type:'json'};
import {team} from './run.mjs';
export function dateJob(stale=false) {
  const {previous,current} = timetable;
  if (previous===current || ![previous,current].every(d=>new Date(d).toISOString().slice(0,10)===d)) throw Error('Check timetable');
  const notice = `Draft: Repair class on ${stale ? previous : current}.`;
  const blocked = notice !== `Draft: Repair class on ${current}.`;
  const verdict = blocked ? 'Blocked: old date' : 'Ready for human review';
  const rows = [ ['coordination','Issue a correction','Check the repair class date'],
    ['insight','Read timetable',current], ['studio','Draft correction',notice], ['assurance','Compare dates',verdict] ];
  const items = rows.map(([id,title,output],i)=>({id,title,output,priority:4-i,
    agent:team.agents.find(a=>a.id===id).name,project:{name:'Repair class',id:'class'},
    status:i===3 ? (blocked?'blocked':'review') : 'done'}));
  return {input:{...timetable},items,notice,blocked,verdict};
}
export function dateReview(result,decision) {
  if (!['accept','return'].includes(decision) || JSON.stringify(result)!==JSON.stringify(dateJob())) throw Error('Check date and decision');
  return {decision,source:result.input,lesson:decision==='accept'?result.notice:'Check timetable',externalAction:false};
}
