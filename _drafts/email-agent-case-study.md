# Case study: Email AI agent (template)

> Jekyll does not publish folders whose names start with `_`, so this draft stays private.
> Fill in each [bracketed] item. Leave out anything client-confidential: give ranges or
> percentages instead of exact volumes, and don't name the client.

## TL;DR (2 sentences)
I led the build of a LangGraph agent that triages and acts on [type of emails] for a Fortune 500 US client.
It now handles 90% of [what, exactly: emails / workflow types / tickets] with no manual touch.

## Context
- What the email workflow was: [e.g. order changes, invoice queries, support requests]
- Volume and pace: [~N emails/day, peaks, SLA]
- Who handled it before, and what that cost: [team size, turnaround time]
- Constraints: [compliance, data residency, systems you had to integrate with, latency budget]

## Architecture
Add a diagram (Excalidraw or Mermaid export) showing:
inbox ingestion → pre-processing → scoring stage → LLM-as-a-Judge stage → action / human review → downstream systems

- Why LangGraph rather than a single prompt or a plain chain: [state, retries, branching, checkpoints]
- What each classification stage does and why the work is split up: [cost, latency, accuracy]
- How the judge is prompted and calibrated: [rubric, thresholds]
- When a case goes to a human: [confidence threshold, categories always reviewed]

## Hard parts and decisions
1. [Something that failed in v1 and what you changed]
2. [A trade-off: accuracy vs cost vs latency, and the number you chose]
3. [How you evaluated it: labelled set size, metrics, regression tests before each release]

## Results
- 90% of [X] automated (measured as [how], over [period])
- [Accuracy / precision on the automated set]
- [Turnaround time before → after]
- [Cost per email, if you know it]

## What I'd do differently
[One or two honest sentences. Reviewers who read engineering write-ups value this section a lot.]

## Stack
LangGraph · Python · [LLM provider/model] · [queue/storage] · [deployment target] · [observability]
