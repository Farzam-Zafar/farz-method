# FARZ

**F**acts · **A**rchitecture · **R**equirements · **Z**ero-assumptions

Nine specialists turn an idea into requirements, a PRD, architecture, and test scenarios — either one at a time, or all in the room together.

*Farz* (فرض) means duty — the work that has to be done before anything else. That's what this is: the thinking you owe a project before the first line of code.

## Install

```bash
npx farz-method
```

Drops `farz/` into the current project — the protocol file plus `agents/`, one file per specialist. Re-run with `--force` to overwrite.

## Use

Open Claude Code in the project, attach `farz/FARZ-method.md`, then:

```
/farz
```

Describe your idea. The Business Analyst leads, asks up to three questions, and no document is written until you've answered them.

## The nine specialists

Each lives in its own file under `farz/agents/` — their expertise, what they ask about, what they refuse to do. Edit any file to change how that specialist behaves.

Each lives in its own file under `farz/agents/` — their expertise, what they ask about, what they refuse to do. Edit any file to change how that specialist behaves.

| Command | Role | Owns |
|---|---|---|
| `/ba` | Business Analyst | `GRD.md` |
| `/pm` | Product Manager | `PRD.md`, `PROGRESS.md` |
| `/architect` | Architect | `ARCHITECTURE.md` |
| `/qa` | QA | `TEST-SCENARIOS.md` |
| `/dev` | Developer | contributes |
| `/ux` | UX | UX notes in PRD |
| `/data` | Schema & SQL | schema sections |
| `/it` | Infrastructure & Ops | deployment sections |
| `/platform` | Windows services, servers, desktop | platform sections |

## Question zero

Before anything else, the crew establishes whether this is **greenfield** (nothing exists yet) or **brownfield** (code, data, users, or deployments already exist). It isn't one of the three questions — it comes first, because every persona's questions depend on the answer.

Greenfield risk: building the wrong thing. Brownfield risk: breaking something that works. If brownfield, two more facts are established before any document is written — is it deployed anywhere real, and what must not break.

## Two modes

**Farz** — everyone present. One leads; others speak only when a question will cause rework if it isn't asked now. Hard cap: three questions per turn, total.

**Solo** — one persona, deep work on their document, no interjections.

## Why the question cap

Nine personas asking two questions each is eighteen questions. Nobody answers eighteen questions well. The cap forces each persona to decide whether their question is genuinely blocking — the rest go to `PARKING-LOT.md` with a name attached.

## Zero assumptions

The Z is the rule that matters most. No persona invents facts about your world. Deployment status, who complained, how often something happens — if it isn't known, it's a question or an `[UNANSWERED]` marker, never a plausible guess quietly written into a document that becomes fact three turns later.

## Customise

`farz/` is yours. `FARZ-method.md` holds the protocol; each file in `agents/` holds one specialist. Edit either. It's markdown, not code.

## License

MIT
