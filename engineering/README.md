# Practice and evidence

For each role: learn the rule, name the ability, locate the authoritative input, compare strong and weak examples, pick a method and a tool, do a task, evaluate it, then change one thing and repeat. Shared skills include judgement, clear handoffs, source checking, tool choice, privacy, testing and recovery.

The seven role checks in [offline tests](../evals/offline.test.mjs) require an exact result and rejection of an altered handoff. Passing proves only these examples. Require independently reviewed work before treating a skill as mastered. No credential, professional qualification or model grade follows.

## Optional text generator

Import `propose` from [the adapter](../plugins/proposals.mjs). Call `await propose({requests:12,limit:8}, generate)` with your own trusted async `generate(packet, {signal})` returning a JSON string. The packet names the role, task, output format and previous verified values. Use fictional counts only. No generator is installed. The callback runs with your process permissions, so use trusted code only and honour cancellation.

Seven sequential calls at most. Each has a 15 second response deadline, no retry and a 512 character reply limit. Check each answer against the local calculation before passing it on. The first mismatch stops the run. The timer cannot stop a callback that ignores cancellation. The [adapter test](../evals/plugin.test.mjs) uses fixed examples, not inference. Run the local workflow instead if no generator is available.
