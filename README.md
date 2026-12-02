# SpecLoop

**Meeting notes in, reviewed PRD changes out.** SpecLoop reads meeting notes, proposes PRD changes that each quote the meeting they came from, lets the PM accept, edit or reject each one, and exports a versioned PRD every iteration.

> Portfolio project on fictional data. The demo company, its meetings and its PRD are invented for this project; no real company or personal data is used.

**Status: in development.** Today the repo holds the app skeleton, a landing page that states the problem and scope, and CI. No feature below works yet. v1.0 (features 1–13) is planned for **15 January 2027**; progress is tracked in [ROADMAP.md](ROADMAP.md) and [CHANGELOG.md](CHANGELOG.md). Live link: added once the Vercel project is imported.

## The problem

Product decisions get made in meetings: a date slips in sizing, a requirement is dropped in design review, an owner changes in sprint review. Those decisions rarely make it back into the PRD. The spec goes stale, engineers build from an old version, and when someone asks "when did we cut that, and why?" nobody can point to an answer.

Meeting-summary tools produce a recap, not a spec change. AI PRD writers produce a fresh document, not a reviewed edit to the one the team already works from. Neither shows which meeting a line came from.

## Who it's for

A PM at a 20–200 person software company who runs discovery, planning and delivery meetings for one feature and owns its PRD.

## How it will work

1. **Paste notes** from a meeting, or load one of six built-in sample meetings.
2. **Extract** decisions, requirements, open questions, risks and action items (with owner and due date) as structured JSON validated against a schema.
3. **Propose** each item as a change to a specific PRD section. Items without a verbatim quote that exists in the notes are dropped.
4. **Review**: the PM accepts, edits or rejects every proposed change. The AI never edits the PRD on its own.
5. **Version**: accepted changes produce the next PRD version (v0.1 → v0.N) with a changelog of what changed and why, and every line links back to its meeting and quote. Export as Markdown or PDF.

## Across the project lifecycle

| Phase | What SpecLoop does |
|---|---|
| Initiating | Discovery interview notes become PRD v0.1 |
| Planning | Kickoff and design review fill in scope and requirements |
| Executing | Action items with owners and due dates; a decision log |
| Monitoring & controlling | Versions + changelog, contradiction flags, open questions opening and closing, a gap check per version |
| Closing | Retro notes produce the final version and lessons learned |

## v1.0 scope

**Tier 1 – the core loop**

1. Paste meeting notes; the 6 sample meetings and a starter PRD are built in
2. AI extraction into decisions, requirements, open questions, risks and action items (owner, due date), validated against a schema
3. Each extracted item becomes a proposed change to a specific PRD section
4. Accept, edit or reject each proposed change
5. PRD versions with a changelog of what changed and why
6. Export Markdown and PDF (browser print)
7. Cached demo run: the full demo works with no API key, using recorded responses labelled as such in the UI

**Tier 2 – why it's worth building**

8. Quote check: every item must carry a verbatim quote found in the notes, or it is dropped
9. Traceability: every PRD line from a meeting links to that meeting and quote
10. Contradiction flags when a proposed change conflicts with the current PRD (dates, scope, owners, numbers)
11. Evaluation harness comparing extraction with hand labels (found vs invented), run in CI
12. Decision log and RAID register; open questions close when a later meeting answers them
13. PRD gap check: required sections, dated numeric success metrics, scope in/out, engineering sign-off

**Out of v1.0** (see [ROADMAP.md](ROADMAP.md)): priority tags, gap score over time, Word export, version comparison, merging repeated requirements, RICE scoring, audio transcription, accounts, integrations, a database.

## Key decisions and trade-offs

| Decision | Why | Cost |
|---|---|---|
| The AI proposes; the PM approves every change | The PM is accountable for the spec. A silent AI edit to a PRD is worse than no tool. | More clicks than auto-apply. |
| Every item must quote the notes verbatim | A quote can be checked by code; a paraphrase can't. Drops invented decisions before a human sees them. | Some real items phrased loosely in the notes will be dropped. |
| Measure extraction against hand labels in CI | "It works" is a claim; found vs invented decisions on labelled meetings is a number. | Labelling six meetings by hand is slow. |
| Cached demo from recorded responses | A reviewer can run the whole loop without a key or after the free tier runs out. | Recorded output can drift from the live model; it is labelled as recorded. |
| Browser storage, no database or accounts | One PM, one feature: localStorage is enough and keeps the demo free and instant. | No sharing or multi-user review in v1.0. |
| Pure TypeScript modules in `lib/`, unit-tested | Quote check, versioning, contradiction and gap rules are deterministic and testable without the model. | More upfront structure than a single API route. |
| Rule-based contradiction and gap checks | Predictable, explainable flags a PM can trust. | Misses conflicts that need judgement. |

## Stack

Next.js (App Router) + TypeScript + Tailwind on Vercel · Gemini free tier via a server route, structured JSON validated with a schema · Vitest · GitHub Actions (lint, typecheck, tests, build; the extraction eval joins in Build 7).

## Run it locally

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test
npm run build
```

No API key is needed for development. Once extraction lands, a live run will read `GEMINI_API_KEY` from the environment; without it, the app uses the recorded demo responses.

## Project docs

- [ROADMAP.md](ROADMAP.md): Now / Next / Later, each tied to a user problem
- [CHANGELOG.md](CHANGELOG.md): what changed in each release
