---
id: ADR-0000
title: <Short Imperative Title>
status: Proposed # Proposed | Accepted | Superseded | Deprecated
date: YYYY-MM-DD
applies_to:
  - <relative/path/or/dir/>
supersedes: null
---

# ADR-0000: <Short Imperative Title>

## Context
<What technical, architectural, SEO, or security constraint motivated this decision?>

## Decision
<Clear statement of the chosen design, ownership boundaries, and tradeoffs.>

## Consequences
- **Positive**: <Maintainability, security, performance, or SEO gains.>
- **Trade-offs**: <Accepted constraints or operational requirements.>

## Agent Guardrails (Non-Negotiable)
- **MUST**: <Mandatory invariant whenever touching files matched by `applies_to`.>
- **MUST NOT**: <Explicitly prohibited pattern, coupling, or security regression.>
- **MUST**: Update matching `EGM.md` contracts and `docs/project-log.md` if exported boundaries change.

## Verification
- <Exact lint, build, hygiene, or runtime HTTP check required after edits.>
