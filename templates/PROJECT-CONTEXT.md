# Project Context — <project>

    owner:    BA
    project:  greenfield | brownfield
    source:   brownfield — read from the codebase, not from interview
              greenfield — what is already decided, and what is open
    updated:  <date>

> Written in English, whatever language the session is conducted in.

> Fill the section matching this project's path. Mark the other **not applicable**
> rather than deleting it, so a reader can tell which path was taken.

---

## Brownfield — what exists

### What this is
<Two or three sentences. What the software does and who uses it.>

### How it is built
<Language, framework, notable dependencies, project layout, entry points.>

### What it actually does
<Real capabilities, read from the code rather than the README — which is often
out of date.>

### How it is tested and built
<Test framework, what is actually covered versus what exists, build and
packaging steps, what the build refuses to do.>

### How it is deployed
<Installer, package, target environment, upgrade behaviour, what is preserved
across versions.>

### What state it keeps
<Config files, databases, anything written to disk or surviving an upgrade.>

### Load-bearing decisions
<The choices everything else rests on. These cannot be changed cheaply.>

### What looks fragile
<Untested paths, silent failure modes, TODOs that matter, places where a failure
would not surface.>

---

## Greenfield — what is already decided

### What is being built
<Two or three sentences. What it will do and who will use it.>

### What it must talk to
<Existing systems, formats, protocols, data it must accept or produce. Even a
new project is rarely alone.>

### Already chosen, not up for debate
<Language, platform, hosting, deadline, budget, team skills. Treating a settled
constraint as an open question wastes weeks.>

### Genuinely open
<What is still to be decided. Naming this prevents the opposite error —
inheriting a decision nobody remembers making.>

### Who will operate it, and where
<The environment this will actually run in, and who keeps it running.>

### Decisions that will become load-bearing
<The choices that will still be shaping this in three years. Argue them now,
while arguing is cheap.>

---

## What could not be determined

<Deployment status, who the users are, what they complain about, how often
something happens, whether anyone asked for the proposed change, what the real
deadline is. On brownfield these are absent from the repository; on greenfield
they are absent from the constraints. Either way they are `[UNANSWERED]` and
become the first real questions to the user — never guesses.>
