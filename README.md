# FARZ

**F**acts · **A**rchitecture · **R**equirements · **Z**ero-assumptions

Nine specialists turn an idea into requirements, a PRD, architecture, and test scenarios — either one at a time, or all in the room together.

**[farzmethod.farzamzafaryab.com](https://farzmethod.farzamzafaryab.com)** — see the crew at work.

*Farz* (فرض) means duty — the work that has to be done before anything else. That's what this is: the thinking you owe a project before the first line of code.

## Install

> **New to Claude Code or Node.js?** Follow the step-by-step [installation guide](INSTALL.md) — prerequisites, Windows/macOS/Linux commands, and fixes for common errors.

**As a Claude Code plugin** — recommended, gives you `/farz` and every persona as a slash command:

```
/plugin marketplace add Farzam-Zafar/farz-method
/plugin install farz@farz-method
```

Restart Claude Code, then type `/farz`. On first run it asks your name and where to put `farz/`, then copies the method, the nine personas and the ten templates into your project — so you can read and edit them, rather than leaving them buried in the plugin folder.

Two commands, nothing else to install.

**Or as files in your project**, if you would rather attach the method manually:

```bash
npx farz-method
```

Asks three things — your name, whether the project is new or existing, and where to put `farz/` (enter accepts the current directory). Re-run with `--force` to overwrite.

For scripted installs, pass all three and it won't prompt:

```bash
npx farz-method --name "Your Name" --project existing --dir ./my-project
```

Note that the **plugin** always installs to `~/.claude/plugins/` — that is how Claude Code works, and it is not a problem: the plugin is global, but the documents it writes land in whichever project you run `/farz` from.

## Use

```
/farz
```

Or work with one specialist at a time: `/ba`, `/pm`, `/architect`, `/qa`, `/dev`, `/ux`, `/data`, `/it`, `/platform`. Plus `/who`, `/status`, and `/park`.

Call a specialist with nothing else and you get a menu rather than an unwanted document:

```
QA — how each requirement is proven, and the failures that stay quiet

  1. Brief me          what I'd be looking at on this project, and why
  2. Explore together  work through it with you, asking as I go
  3. Review            my read on something you already have
  4. Ask me questions  I interrogate you, three at a time
  5. Write it          produce docs/TEST-SCENARIOS.md
```

Give it a task directly — `/qa the config screen needs test scenarios` — and it skips the menu.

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

## Grounds itself before it asks

One document comes before all the others, on either path.

**Existing project?** The Business Analyst reads your repository and writes `PROJECT-CONTEXT.md` from the code — what the software is, how it is built, what state it keeps, what looks fragile. Nobody asks you to describe your own codebase.

**New project?** The same document, built differently: what is already decided and not up for debate, what is genuinely open, what it has to talk to, and which choices will still be shaping this in three years. A new project is rarely as open as it feels.

Either way the last section is *what could not be determined* — and that becomes the first real questions.

## Question zero

Before anything else, the crew establishes whether this is **greenfield** (nothing exists yet) or **brownfield** (code, data, users, or deployments already exist). It isn't one of the three questions — it comes first, because every persona's questions depend on the answer.

Greenfield risk: building the wrong thing. Brownfield risk: breaking something that works. If brownfield, two more facts are established before any document is written — is it deployed anywhere real, and what must not break.

## When not to use it

A bug fix, a single obvious change, a spike, pure technical debt, or a decision already made that just needs executing. Planning has a cost and these do not repay it. FARZ earns its cost when the problem is not fully understood, when several specialisms have a stake, or when getting it wrong is expensive to undo.

Each persona also says when *it* should not be called — the BA does not belong on a bug fix, the Architect does not belong on a change that fits existing structure.

## Documents, then work

The crew writes into `farz/docs/` — project context, GRD, PRD, architecture, test scenarios, decisions, parking lot, progress.

Every document has a template, so two sessions produce the same shape. Once the PRD and architecture are stable, PM breaks them into `farz/epics/` and `farz/stories/` — one file each, every story carrying acceptance criteria written as observable behaviour and the specific check that would fail if it were broken.

Not before, though. Sharding an unstable PRD produces stories that get rewritten, and rewritten stories are worse than none.

## Two modes

**Farz** — everyone present. One leads; others speak only when a question will cause rework if it isn't asked now. Hard cap: three questions per turn, total.

**Solo** — one persona, deep work on their document, no interjections.

## Why the question cap

Nine personas asking two questions each is eighteen questions. Nobody answers eighteen questions well. The cap forces each persona to decide whether their question is genuinely blocking — the rest go to `PARKING-LOT.md` with a name attached.

## Readable turns

Questions arrive at the end of a turn, in one numbered block, with numbered options — so you answer with a character rather than a paragraph. Never scattered through the prose, never a wall of raw `[UNANSWERED]` markers pasted in, never the real question buried under four hundred words.

A turn that takes a minute to read gets skimmed, and skimmed turns get shallow answers. Length belongs in the documents.

## Asks when it has to

An unknown that sits in one section gets an `[UNANSWERED]` marker and the work continues. An unknown that would make everything after it wrong stops the work — the specialist says what it hit, why it blocks, and asks, with numbered options where the answer is a choice.

The three-question cap governs how a turn opens, so you are not buried at the start. It does not stop a specialist asking when the work itself hits a wall.

## Speaks your language, writes in English

Talk to the crew in whatever language you like. The documents come out in English, because they outlive the conversation — handed to developers, pasted into tickets, read by people who were not in the room.

## Zero assumptions

The Z is the rule that matters most. No persona invents facts about your world. Deployment status, who complained, how often something happens — if it isn't known, it's a question or an `[UNANSWERED]` marker, never a plausible guess quietly written into a document that becomes fact three turns later.

## Customise

It's markdown, not code. `FARZ-method.md` holds the protocol; each file in `agents/` holds one specialist. Edit either — installed as a plugin they live under `~/.claude/plugins/`, or run `npx farz-method` to get a copy in your project you can change freely.

## License

MIT
