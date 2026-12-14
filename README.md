# FARZ

**F**acts · **A**rchitecture · **R**equirements · **Z**ero-assumptions

[![npm](https://img.shields.io/npm/v/farzcrew?color=ff7a59)](https://www.npmjs.com/package/farzcrew)
[![License: MIT](https://img.shields.io/badge/license-MIT-c3a6ff)](https://github.com/Farzam-Zafar/farz-method/blob/main/LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-7cc6fe)](#install)

**A planning crew for Claude Code.** Nine specialists — BA, PM, Architect, QA, Dev, UX, Data, IT and Platform — turn an idea into requirements, a PRD, architecture and test scenarios. They ask three questions at a time, read your code instead of asking you to describe it, and never invent facts about your project.

<p align="center">
  <a href="https://farzmethod.farzamzafaryab.com"><img src="https://raw.githubusercontent.com/Farzam-Zafar/farz-method/main/assets/farz-office.gif" alt="The FARZ office: you sit at the top desk, nine specialists ask questions and send documents to farz/docs" width="720"></a>
  <br>
  <a href="https://farzmethod.farzamzafaryab.com"><b>farzmethod.farzamzafaryab.com</b></a> — see the crew at work
</p>

*Farz* (فرض) means duty — the work that has to be done before anything else. That's what this is: the thinking you owe a project before the first line of code.

---

## Why FARZ

Ask an AI to plan a project and you usually get one of two things: a wall of eighteen questions, or a confident document full of things it made up. FARZ is built to avoid both.

- **Three questions per turn, total.** Not three per specialist. A question earns a slot only if leaving it unanswered would cause something to be built wrong. Everything else goes to the parking lot.
- **Zero assumptions.** Deployment status, who complained, how often something happens — if it isn't known, it's a question or an `[UNANSWERED]` marker, never a plausible guess that becomes fact three turns later.
- **Reads before it asks.** On an existing project the BA reads your repository and writes `PROJECT-CONTEXT.md` from the code. Nobody asks you to describe your own codebase.
- **Answers in one character.** Questions arrive at the end of a turn, numbered, with numbered options.
- **Speaks your language, writes in English.** Talk to the crew in Urdu, Hindi, Arabic or anything else. The documents come out in English, because developers and tickets read them later.
- **Knows when to stay out.** A bug fix or a single obvious change doesn't need a planning crew, and FARZ says so.

## Install

**Claude Code plugin** — recommended. Gives you `/farz` and every specialist as a slash command. Inside Claude Code:

```
/plugin marketplace add Farzam-Zafar/farz-method
/plugin install farz@farz-method
```

Restart Claude Code, then type `/farz`.

**Or as files in your project** (needs Node.js):

```bash
npx farzcrew
```

This copies the method, personas and templates into `farz/` so you can read and edit them, and adds the slash commands to your project's `.claude/commands/`.

> **New to Claude Code or Node.js?** The [step-by-step installation guide](https://github.com/Farzam-Zafar/farz-method/blob/main/INSTALL.md) covers prerequisites, Windows/macOS/Linux commands, and fixes for common errors.

## Use

```
/farz
```

Describe your idea. The Business Analyst leads, establishes whether the project is new or existing, asks up to three questions — and no document is written until you've answered them.

Or work with one specialist at a time: `/ba`, `/pm`, `/architect`, `/qa`, `/dev`, `/ux`, `/data`, `/it`, `/platform`. Call one with nothing else and you get a menu rather than an unwanted document:

```
QA — how each requirement is proven, and the failures that stay quiet

  1. Brief me          what I'd be looking at on this project, and why
  2. Explore together  work through it with you, asking as I go
  3. Review            my read on something you already have
  4. Ask me questions  I interrogate you, three at a time
  5. Write it          produce docs/TEST-SCENARIOS.md
```

Give it a task directly — `/qa the config screen needs test scenarios` — and it skips the menu.

Plus `/who` (who owns what), `/status` (who has moved, who is blocked, what is unanswered) and `/park <question>` (park a question instead of answering it now).

## The nine specialists

Each lives in its own file in `agents/` — their domain expertise, what they ask about, what they refuse to do, and how an existing codebase changes their work.

| Command | Role | Focus | Owns |
|---|---|---|---|
| `/ba` | Business Analyst | The problem and the evidence | `GRD.md` |
| `/pm` | Product Manager | Scope, sequencing, epics and stories | `PRD.md`, `PROGRESS.md` |
| `/architect` | Architect | Structure, boundaries, what is expensive to change later | `ARCHITECTURE.md` |
| `/qa` | QA | How each requirement is proven | `TEST-SCENARIOS.md` |
| `/dev` | Developer | Buildability and true cost against the real code | contributes |
| `/ux` | UX | What the user sees, and what they will misunderstand | UX notes in PRD |
| `/data` | Schema & SQL | What is stored, in what shape, and migration | schema sections |
| `/it` | Infrastructure & Ops | Deployment, environments, CORS, secrets | deployment sections |
| `/platform` | Platform | Windows services, servers, desktop behaviour | platform sections |

## How a session runs

1. **Question zero.** Greenfield (nothing exists yet) or brownfield (code, data, users or deployments already exist)? Greenfield risk is building the wrong thing; brownfield risk is breaking something that works. Every later question depends on the answer.
2. **Project context.** On an existing project, read from the code: what the software is, how it's built, what state it keeps, what looks fragile. On a new one: what is already decided, what is genuinely open, and which choices will still be shaping it in three years. The last section is always *what could not be determined* — those become the first real questions.
3. **Three questions at a time,** until the blocking unknowns are gone. An unknown that would make everything after it wrong stops the work and gets asked; one that sits in a single section gets an `[UNANSWERED]` marker and work continues.
4. **The documents** — GRD, PRD, architecture, test scenarios, decisions — each from a template, so two sessions produce the same shape.
5. **Epics and stories,** only once the PRD and architecture are stable. Every story carries acceptance criteria written as observable behaviour, and the specific check that would fail if it broke. Sharding an unstable PRD produces stories that get rewritten, and rewritten stories are worse than none.

### Two modes

- **Farz** — everyone present. One leads; others speak only when a question will cause rework if it isn't asked now.
- **Solo** — one specialist, deep work on their document, no interjections.

## What you get

```
farz/
  FARZ-method.md       the protocol
  PROFILE.md           your name and project type
  agents/              the nine specialists, one file each
  templates/           ten document templates
  docs/
    PROJECT-CONTEXT.md
    GRD.md
    PRD.md
    ARCHITECTURE.md
    TEST-SCENARIOS.md
    DECISIONS.md
    PARKING-LOT.md     questions that can wait, with who asked
    PROGRESS.md
  epics/               one file per epic
  stories/             one file per story
```

## When not to use it

A bug fix, a single obvious change, a spike, pure technical debt, or a decision already made that just needs executing. Planning has a cost and these do not repay it. FARZ earns its cost when the problem is not fully understood, when several specialisms have a stake, or when getting it wrong is expensive to undo.

Each specialist also says when *it* should not be called — the BA does not belong on a bug fix, the Architect does not belong on a change that fits existing structure.

## Customise

It's markdown, not code. `FARZ-method.md` holds the protocol; each file in `agents/` holds one specialist. Edit either. Installed as a plugin, FARZ copies them into your project's `farz/` folder on first run, so your edits stay with your project.

## Contributing

Found a specialist asking the wrong question, or a document missing a section? [Open an issue](https://github.com/Farzam-Zafar/farz-method/issues) with what you ran and what you expected. Pull requests that change a persona should say which situation it handled badly before.

## License

MIT
