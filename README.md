# Repair club workforce

Run a fictional workshop with no app, account or model. Use Node 22.18 or later. Run from this directory:

```sh
node examples/first-job/replay.mjs
```

The date in a draft disagrees with the timetable. The check refuses it, then a fresh run uses the correct date:

```text
Draft: Repair class on 2032-05-04. Blocked: old date
Draft: Repair class on 2032-05-11. Ready for human review
Stopped before sending.
```

Run `node --test evals/*.test.mjs` for both jobs and the optional adapter. No installation. These are deterministic checks, not recorded model conversations. See [the example company](examples/sample-company/VISION.md), [cookbook](cookbook/README.md), [shared brain](brain/README.md), [practice and limits](engineering/README.md), [decisions](processes/README.md) and [changes](CHANGELOG.md).

## Explore a department

- [Operations](departments/operations/README.md): Scope one batch
- [Research](departments/research/README.md): Compare capacity
- [Business development](departments/business-development/README.md): Classify load
- [Strategy & innovation](departments/strategy-and-innovation/README.md): Choose a split
- [Engineering](departments/engineering/README.md): Allocate safely
- [Creative & communications](departments/creative/README.md): Explain the result
- [Quality](departments/quality/README.md): Reconcile independently

[Team catalogue](catalog/team.json) holds example character descriptions, methods and A–O practice notes. These are data, not installed profiles. Each folder names the exact skill, local tool, checks and handoff. No external actions, schedules, history, paid services or licence grant.
