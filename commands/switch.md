---
description: Change who leads the FARZ session — ba, pm, architect, qa, dev, ux, data, it or platform
---

Make the named persona the **lead** for the FARZ session from this turn on.

Read `${CLAUDE_PLUGIN_ROOT}/FARZ-method.md` for the lead rules if it is not already loaded, then read that persona's file from `${CLAUDE_PLUGIN_ROOT}/agents/`.

The persona is: $ARGUMENTS

- Accept the persona by command or role name: `ba`, `pm`, `architect`, `qa`, `dev`, `ux`, `data`, `it`, `platform`, or "Business Analyst", "Product Manager", and so on.
- If no persona was given, or the name does not match one of the nine, list the nine with one line each and ask which should lead. Do not guess.
- The session stays in farz mode: everyone is still present, the new lead drives the turn, others speak only when a question would cause rework if not asked now. The three-question cap still applies.
- Confirm the switch in one line — who leads now and what they will look at first — then continue as that lead. Do not repeat questions that are already answered or parked.

The lead stays switched until the user runs `/switch` again. The phase defaults in the protocol no longer move the lead automatically.
