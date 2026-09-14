---
description: Set up FARZ in this project — copies the method, personas and templates into farz/
---

Set up FARZ in a project folder. Always ask **where** it should go — offer the current directory as a one-keystroke option, but never assume it silently. This copies the method into the project so the user can read and edit it, rather than leaving it inside the plugin.

## Ask first

Ask these three, one message, numbered so they can answer briefly:

```
Setting up FARZ.

  1. What should the crew call you?
  2. Is this a new project or an existing one?  (new / existing)
  3. Where should farz/ go?  (enter for <current directory>)
```

Wait for the answers. Do not guess any of them — especially not the project type, which changes how every persona works.

If they only answer some, ask again for the rest rather than filling in the gaps.

## Then build the folder

Create this structure under the directory they gave:

```
farz/
  FARZ-method.md      copied from ${CLAUDE_PLUGIN_ROOT}/FARZ-method.md
  PROFILE.md          written from their answers
  agents/             all nine copied from ${CLAUDE_PLUGIN_ROOT}/agents/
  templates/          all ten copied from ${CLAUDE_PLUGIN_ROOT}/templates/
  docs/               empty
  epics/              empty
  stories/            empty
```

Copy the files as they are — do not summarise, rewrite, or shorten them. The nine agent files are `ba.md`, `pm.md`, `architect.md`, `qa.md`, `dev.md`, `ux.md`, `data.md`, `it.md`, `platform.md`. The ten templates are `GRD.md`, `PROJECT-CONTEXT.md`, `PRD.md`, `ARCHITECTURE.md`, `TEST-SCENARIOS.md`, `EPIC.md`, `STORY.md`, `DECISIONS.md`, `PARKING-LOT.md`, `PROGRESS.md`.

Put a `.gitkeep` in each of the three empty folders so git preserves them.

**If `farz/` already exists**, say so and ask whether to leave it, refresh the method and personas while keeping everything in `docs/`, `epics/` and `stories/`, or start over. Never overwrite their written documents.

## PROFILE.md

```
# Profile

    name:    <their name>
    project: <brownfield — code already exists | greenfield — nothing built yet>

Address this person by name. Question zero is answered above — do not re-ask it.

<If brownfield: the BA must produce docs/PROJECT-CONTEXT.md by reading the
codebase before any other document.
If greenfield: the BA must produce docs/PROJECT-CONTEXT.md by separating what
is already decided from what is genuinely open, before any other document.>
```

## Then confirm

Show what was created — the folder path and what is in it — and say that `/farz` starts a session, or any persona command works on its own.

Do not start a planning session in the same turn. Setup is setup.

$ARGUMENTS
