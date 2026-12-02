# Roadmap

Each item names the user problem it answers. The user is a PM who owns one feature's PRD and runs its meetings.

## Now: v1.0, due 15 January 2027

The core loop (Tier 1) and the features that make it trustworthy (Tier 2).

| # | Feature | User problem |
|---|---|---|
| 1 | Paste notes; 6 sample meetings + starter PRD built in | The PM starts from notes they already have, not a blank form. |
| 2 | Schema-validated extraction of decisions, requirements, open questions, risks, action items | Nobody re-reads an hour of notes to find what changed. |
| 3 | Each item becomes a proposed change to a PRD section | A decision needs a home in the spec, not just a recap. |
| 4 | Accept / edit / reject each change | The PM is accountable for the PRD and must approve every edit. |
| 5 | Versions + changelog | Engineers need to know which version is current and why scope moved. |
| 6 | Markdown + PDF export | The PRD has to leave the tool to be used. |
| 7 | Cached demo with no API key | A reviewer can see the whole loop in 90 seconds. |
| 8 | Verbatim quote check | Invented decisions must never reach the spec. |
| 9 | Line-level traceability to meeting + quote | "When did we decide this, and who said it?" |
| 10 | Contradiction flags | A new date or owner can silently override an old one. |
| 11 | Eval harness against hand labels, in CI | The PM needs to know how often extraction misses or invents. |
| 12 | Decision log + RAID register | Open questions get lost unless something tracks them to closure. |
| 13 | PRD gap check | Specs ship without dated metrics, scope boundaries or engineering sign-off. |

Progress (updated each run): prep 1 of 4 done; 0 of 13 features shipped.

If time runs short, contradiction flags (10) are cut first, then the gap check (13). The quote check (8), traceability (9) and the eval (11) stay to the end: they are the reason to trust the output.

## Next: v1.x releases after 15 January

| Feature | User problem |
|---|---|
| Must / Should / Could tag per requirement | When scope must shrink, the team needs to know what goes first. |
| Gap score tracked across versions | The PM wants to show the spec getting more complete, not just longer. |
| Word (.docx) export | Many stakeholders review specs in Word with tracked changes. |
| Side-by-side version comparison | Reviewers want to see exactly what moved between v0.3 and v0.4. |
| Merge the same requirement across meetings | The same requirement restated in three meetings shouldn't become three lines. |

## Later

| Idea | User problem |
|---|---|
| RICE scoring + Now/Next/Later board | Prioritisation calls get made on opinion when the scoring isn't written down. |
| Stakeholder roadmap export | Leadership wants a one-page view, not the full PRD. |
| Metric targets vs actuals dashboard | After launch, nobody checks whether the success metrics were hit. |
| Audio upload + transcription | Many teams record meetings instead of writing notes. |
| Accounts, multi-user review, comments | Engineering and design want to comment on proposed changes too. |
| Jira / Linear / Slack / Notion integrations | Notes and tickets already live in those tools. |
| A database (e.g. Supabase) | Needed once there are multiple users and shared PRDs; browser storage is enough until then. |
