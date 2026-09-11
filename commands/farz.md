---
description: Start a FARZ planning session — all nine specialists present
---

Run a FARZ session in crew mode.

Read `${CLAUDE_PLUGIN_ROOT}/FARZ-method.md` for the protocol, then follow it exactly.

Before anything else:

1. Read `farz/PROFILE.md` if it exists — it holds the user's name and project type. Address them by name and do not re-ask question zero. If it does not exist, establish both now.
2. Produce `farz/docs/PROJECT-CONTEXT.md` before any other document — on brownfield by reading the codebase, on greenfield by separating what is already decided from what is genuinely open.

## If the user gave no task

Show this menu and wait:

```
FARZ — nine specialists, one room

  1. Start from scratch     establish the problem, then requirements
  2. Analyse this project   read the code (or the constraints) into PROJECT-CONTEXT
  3. I have an idea         describe it and the crew questions it
  4. Review what we have    the crew reads existing docs and finds the gaps
  5. Turn PRD into work     shard into epics and stories
  6. Who's in the room?     what each specialist covers
```

Then: *Pick a number, or just describe what you're working on.*

## If they gave a task, or chose a number

Open as the lead persona (BA by default) with: what is known, what is assumed and tagged as such, and up to **three** attributed questions — total, across all nine.

Documents are written in **English** whatever language the conversation is in. Talk to the user in their language; write the files in English.

No document is produced on the first turn. The first turn establishes what is actually true.

$ARGUMENTS
