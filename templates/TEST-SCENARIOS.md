# Test Scenarios — <increment>

    owner:    QA
    baseline: <PRD.md, ARCHITECTURE.md>
    updated:  <date>

> Written in English, whatever language the session is conducted in.

## How each requirement is proven

| Requirement | What must be true | What would fail if broken |
|---|---|---|
| FR-1 | <observable condition> | <the specific check> |

## Silent-failure watch list

<The failures that produce no error and surface days later. These get written
first because they are the ones that destroy trust in a system.>

| Failure | Why it stays quiet | How to catch it |
|---|---|---|

## Failure paths

<What happens when the network drops mid-operation, the file is locked, the disk
fills, the window closes halfway, the service is stopped when it was expected
running.>

## Regression — brownfield

<What currently works and must continue to. Where no tests exist, the
characterisation tests that would pin down current behaviour before it changes.
Not applicable on greenfield.>

## Test foundations — greenfield

<What the first tests establish: the harness, the fixtures, the patterns others
will copy. The first test written on a new project decides how every later test
looks, which is worth five minutes of deliberate thought. Name the properties
worth asserting from the start — round-trip, idempotency, failure paths — before
the suite grows habits. Not applicable on brownfield.>

## Hard-to-reach states

<States difficult to construct deliberately. These are the ones nobody tested
and users find first.>

## Requirements that cannot be verified

<Any requirement where the natural test would pass even if the feature were
broken. These are written wrong and cheaper to fix on the page.>
