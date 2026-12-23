import * as tools from '../tools/batch.mjs';
import team from '../catalog/team.json' with {type:'json'};
export {team};
export function run(input, fault=false) {
  tools.validate(input);
  const brief = tools.coordination(input);
  const overflow = tools.insight(input);
  const load = tools.demand(overflow);
  const plan = tools.planning(load);
  const split = tools.delivery(input,plan);
  if (fault) split.allocated = input.limit + 1;
  const notice = tools.studio(split);
  const verdict = tools.assurance(input,split,notice);
  const outputs = [brief,overflow,load,plan,split,notice,verdict];
  const blocked = verdict.startsWith('Blocked:');
  const items = team.agents.map(({id,name,role},i) => ({
    id,agent:name,title:role,output:outputs[i],project:{id:'batch',name:'Batch A'},
    status:i===6 ? (blocked?'blocked':'review') : 'done',priority:7-i
  }));
  return {input:{...input},items,blocked,notice,verdict};
}
export function review(result,decision) {
  if (result.blocked || JSON.stringify(run(result.input)) !== JSON.stringify(result))
    throw Error('Blocked or changed run');
  if (!['accept','return'].includes(decision)) throw Error('Unknown decision');
  return {decision,source:result.input,lesson:decision==='accept' ? result.notice : 'Recheck the brief',externalAction:false};
}
