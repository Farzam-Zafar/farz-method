# FARZ

**F**acts · **A**rchitecture · **R**equirements · **Z**ero-assumptions

Nine specialists turn an idea into requirements, a PRD, architecture, and test scenarios — either one at a time, or all in the room together.

*Farz* (فرض) means duty — the work that has to be done before anything else. That's what this is: the thinking you owe a project before the first line of code.

## Install

**As a Claude Code plugin** — recommended, gives you `/farz` and every persona as a slash command:

```
/plugin marketplace add Farzam-Zafar/farz-method
/plugin install farz@farz-method
```

Restart Claude Code, then type `/farz`.

**Or as files in your project**, if you would rather attach the method manually:

```bash
npx farz-method
```

Asks your name and whether the project is new or existing, then drops `farz/` into the current directory. Re-run with `--force` to overwrite. For scripted installs, pass `--name "Your Name" --project new|existing` and it won't prompt.

## Use

```
/farz
```

Or work with one specialist at a time: `/ba`, `/pm`, `/architect`, `/qa`, `/dev`, `/ux`, `/data`, `/it`, `/platform`. Plus `/who`, `/status`, and `/park`.

A solo persona asks what you want before it starts — a briefing on what it covers, exploring the problem together, a review of something you have, questions put to you, or the document written. Give it a task directly and it skips the question.

Describe your idea. The Business Analyst leads, asks up to three questions, and no document is written until you've answered them.

## The nine specialists

Each lives in its own file — their domain expertise, what they ask about, what they refuse to do, and how brownfield changes their work.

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

## Reads your code first

On an existing project, the Business Analyst reads the repository and writes `PROJECT-CONTEXT.md` before asking you anything about it — what the software is, how it is built, what state it keeps, what looks fragile, and what could not be determined from the code.

That last part becomes the first real questions. Nobody asks you to describe your own codebase.

## Question zero

Before anything else, the crew establishes whether this is **greenfield** (nothing exists yet) or **brownfield** (code, data, users, or deployments already exist). It isn't one of the three questions — it comes first, because every persona's questions depend on the answer.

Greenfield risk: building the wrong thing. Brownfield risk: breaking something that works. If brownfield, two more facts are established before any document is written — is it deployed anywhere real, and what must not break.

## Documents, then work

The crew writes into `farz/docs/` — project context, GRD, PRD, architecture, test scenarios, decisions, parking lot, progress.

Once the PRD and architecture are stable, PM breaks them into `farz/epics/` and `farz/stories/` — one file each, every story carrying acceptance criteria written as observable behaviour and the specific check that would fail if it were broken.

Not before, though. Sharding an unstable PRD produces stories that get rewritten, and rewritten stories are worse than none.

## Two modes

**Farz** — everyone present. One leads; others speak only when a question will cause rework if it isn't asked now. Hard cap: three questions per turn, total.

**Solo** — one persona, deep work on their document, no interjections.

## Why the question cap

Nine personas asking two questions each is eighteen questions. Nobody answers eighteen questions well. The cap forces each persona to decide whether their question is genuinely blocking — the rest go to `PARKING-LOT.md` with a name attached.

## Zero assumptions

The Z is the rule that matters most. No persona invents facts about your world. Deployment status, who complained, how often something happens — if it isn't known, it's a question or an `[UNANSWERED]` marker, never a plausible guess quietly written into a document that becomes fact three turns later.

## Customise

It's markdown, not code. `FARZ-method.md` holds the protocol; each file in `agents/` holds one specialist. Edit either — installed as a plugin they live under `~/.claude/plugins/`, or run `npx farz-method` to get a copy in your project you can change freely.

## License

MIT
