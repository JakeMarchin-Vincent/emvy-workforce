export function validate(input) {
  if (!input || Object.keys(input).sort().join() !== 'limit,requests' ||
    ![input.requests,input.limit].every(n => Number.isInteger(n) && n >= 1 && n <= 99))
    throw Error('Expected only requests and limit, integers 1 to 99');
}
export function coordination({requests,limit}) { return `Batch A: ${requests} requests, ${limit} places`; }
export function insight({requests,limit}) { return Math.max(0,requests-limit); }
export function demand(overflow) { return overflow ? 'Above capacity' : 'Fits'; }
export function planning(load) { return load === 'Fits' ? 'One batch' : 'Keep a waiting list'; }
export function delivery({requests,limit}, plan) {
  const allocated = plan === 'One batch' ? requests : Math.min(requests,limit);
  return {allocated, waiting: requests-allocated};
}
export function studio({allocated,waiting}) { return `Draft: ${allocated} allocated, ${waiting} waiting.`; }
export function assurance(input, allocation, notice) {
  validate(input);
  const {allocated,waiting} = allocation;
  if (allocated > input.limit) return 'Blocked: over capacity';
  if (allocated !== Math.min(input.requests,input.limit) || waiting !== input.requests-allocated)
    return 'Blocked: invalid split';
  if (notice !== `Draft: ${allocated} allocated, ${waiting} waiting.`) return 'Blocked: wrong notice';
  return 'Ready for human review';
}
