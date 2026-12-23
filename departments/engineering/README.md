# Engineering · Allocate places

Example character: I turn a decision into a checkable result. I test the exact boundary before handing it on.

## Practice · Allocate safely

Take the smaller of requests and capacity. Put the rest on hold. Sum both to check the original demand. Use the [batch brief](../../examples/first-job/input.json) and the [shared brain](../../brain/README.md). Read only verified handoffs. Stop on a mismatch. Never send or change access.

| Part | Area | Practice |
|---|---|---|
| A | Direction | Allocate places |
| B | Filing | Keep the input and result together in the run log. |
| C | Discipline | Engineering |
| D | Competency | Allocate safely |
| E | Reference | Use the original workshop counts and the previous result. |
| F | Examples | Look for all requests accounted for. Reject overbooking by one. |
| G | Skill and tool | Allocate safely · local delivery function |
| H | Workflow | Take the smaller of requests and capacity. Put the rest on hold. Sum both to check the original demand. |
| I | Handoff | From Strategy & innovation to Creative & communications. Pass the counts and result, or stop on a mismatch. |
| J | Routine | Repeat the boundary test after edits. |
| K | Evaluation | Test for all requests accounted for and reject overbooking by one. |
| L | Learning | Turn a reviewed correction into a new test case before changing this method. |
| M | Initiative | Suggest one boundary case when inputs change. |
| N | Permission and recovery | Draft only. Stop on failure and restart from the brief. |
| O | Reuse | Reuse the method on a different workshop batch, not the previous result. |

## Qualification check

From the workforce root run `node --test --test-name-pattern="Allocate safely" evals/offline.test.mjs`. Check result 5 against the expected values in [the test](../../evals/offline.test.mjs). Change that result and confirm review refuses it. This checks one task, not professional competence. [Mastery method](../../engineering/README.md).
