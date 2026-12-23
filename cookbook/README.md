# Two jobs

**Move a class.** [Replay](../examples/first-job/replay.mjs) calls [dateJob](../workflows/date.mjs) with the old date and then the current one. Operations sets the task, Research reads the timetable, Creative drafts, Quality compares. The optional app shows the draft and decision with [two motion cues](../motion/examples.css). Both are still when reduced motion is on.

**Plan a batch.** Run this from the workforce directory:

```sh
node --input-type=module -e "import {run} from './workflows/run.mjs'; for(const fault of [true,false]) console.log(run({requests:12,limit:8},fault))"
```

The [seven steps](../workflows/run.mjs) use [local tools](../tools/batch.mjs). The deliberate error allocates nine places on eight benches. The corrected split is eight plus four waiting. Try equal counts. Only positive integers up to 99 are accepted. See [the checks](../evals/offline.test.mjs) for altered handoffs, missing counts and every supported pair.
