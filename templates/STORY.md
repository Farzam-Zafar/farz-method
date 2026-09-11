# Story <epic>-<n> — <name>

    epic:     <n> — <epic name>
    owner:    PM, criteria sharpened by QA
    status:   draft | ready | in progress | done
    requires: <what must exist first>

> Written in English, whatever language the session is conducted in.

## The change

<What becomes possible, or what stops going wrong. In the user's terms, not the
implementation's.>

## Acceptance criteria

<Observable behaviour only. "The operator can recover from a failed write
without editing files by hand" — never "the rollback works correctly".>

- [ ] <criterion>
- [ ] <criterion>

## How it is proven

<The specific test or check that would fail if this were broken. Supplied by QA.
A story without this is not ready.>

## Traces to

<The PRD requirement this satisfies. If none, either the PRD is missing
something or this story should not exist.>

## Specialist notes

<Platform on a mechanism, Data on a migration, IT on deployment, Dev on the
parts more expensive than they look.>

## Carried unknowns

<Any `[UNANSWERED]` this story depends on. Carried forward, not quietly
resolved during sharding.>
