# Architecture — <increment>

    owner:        Architect
    contributors: Data, IT, Platform
    baseline:     <PRD.md>
    updated:      <date>

> Written in English, whatever language the session is conducted in.

## Shape

<The structure, its parts, and how they relate. Enough that someone new could
find their way.>

## Boundaries and seams

<Where this system comes apart — for testing, for replacement, for the next
increment. And where it deliberately does not.>

## Failure semantics

<What is atomic. What happens when an operation fails partway. What can safely
be retried.>

## Trust boundaries

<Where data crosses from something controlled to something not. Where validation
belongs.>

## Schema — owned by Data

<Entities, relationships, constraints, and what grows without bound.

**Brownfield:** migration is the substantive part — what exists today, how much,
how dirty, and what happens to records that do not fit the new shape.

**Greenfield:** identity and constraints are the substantive part. Decide what
makes a record distinct and what must always be true before there are rows,
because both are far harder to add afterwards.>

## Deployment and environments — owned by IT

<**Brownfield:** the upgrade path is the deliverable — what happens to
installations already in the field, and how a bad release is undone.
**Greenfield:** the first deployment decides the shape of every later one, so
decide rollback before the first release rather than after the first bad one.

How this reaches the machine. Environments and what differs. Upgrade path and
rollback. Ports, origins, certificates, service accounts. What the person on
call looks at when it misbehaves.>

## Platform behaviour — owned by Platform

<What the platform actually guarantees here, and what it silently does not. Any
assumption in the plan that the platform will not honour.>

## Decisions

| # | Decision | Why | What it rules out |
|---|---|---|---|
| D-1 | <what was decided> | <reason> | <what is now harder or impossible> |

## Open questions

<`[UNANSWERED]` items blocking design choices above.>
