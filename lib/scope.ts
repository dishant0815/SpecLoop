/**
 * The v1.0 scope as data: one source of truth for the landing page,
 * the README feature table and (later) the in-app "what works" list.
 * Each build run flips a feature's status when it ships, so the site
 * never claims more than the code does.
 */

export type Tier = 1 | 2;
export type FeatureStatus = "planned" | "in-progress" | "shipped" | "cut";

export interface Feature {
  id: number;
  tier: Tier;
  name: string;
  /** The PM problem this feature answers, in one line. */
  why: string;
  status: FeatureStatus;
}

export const V1_DUE = "2027-01-15";

export const FEATURES: readonly Feature[] = [
  { id: 1, tier: 1, name: "Paste meeting notes, or load the 6 sample meetings and starter PRD", why: "Start from the notes a PM already has.", status: "planned" },
  { id: 2, tier: 1, name: "AI extraction of decisions, requirements, open questions, risks and action items", why: "Nobody re-reads notes to find what changed.", status: "planned" },
  { id: 3, tier: 1, name: "Each extracted item becomes a proposed change to a PRD section", why: "Decisions need a home in the spec, not just a summary.", status: "planned" },
  { id: 4, tier: 1, name: "Accept, edit or reject each proposed change", why: "The PM owns the PRD; the AI never edits it alone.", status: "planned" },
  { id: 5, tier: 1, name: "PRD versions with a changelog of what changed and why", why: "Engineers can see which version is current and why scope moved.", status: "planned" },
  { id: 6, tier: 1, name: "Export the current version as Markdown or PDF", why: "The PRD has to leave the tool to be used.", status: "planned" },
  { id: 7, tier: 1, name: "Cached demo run that works with no API key", why: "A reviewer can try the whole loop in 90 seconds.", status: "planned" },
  { id: 8, tier: 2, name: "Quote check: every item must quote the meeting verbatim", why: "Stops invented decisions from reaching the spec.", status: "planned" },
  { id: 9, tier: 2, name: "Traceability from each PRD line to its meeting and quote", why: "Answers 'when did we decide this, and who said it?'", status: "planned" },
  { id: 10, tier: 2, name: "Contradiction flags against the current PRD", why: "Catches a new date or owner that silently overrides an old one.", status: "planned" },
  { id: 11, tier: 2, name: "Evaluation harness against hand labels, run in CI", why: "Measures how many decisions it finds and how many it invents.", status: "planned" },
  { id: 12, tier: 2, name: "Decision log and RAID register", why: "Open questions close when a later meeting answers them.", status: "planned" },
  { id: 13, tier: 2, name: "PRD gap check (sections, dated metrics, scope, sign-off)", why: "Shows what the spec is still missing before engineering starts.", status: "planned" },
];

export const LIFECYCLE = [
  { stage: "Initiating", what: "Discovery notes become PRD v0.1." },
  { stage: "Planning", what: "Scope and requirements land in the PRD." },
  { stage: "Executing", what: "Action items with owners and due dates; a decision log." },
  { stage: "Monitoring & controlling", what: "Versions, changelog, contradiction flags, open questions, a gap check per version." },
  { stage: "Closing", what: "Retro notes produce the final version and lessons learned." },
] as const;

export function featuresByTier(tier: Tier): Feature[] {
  return FEATURES.filter((f) => f.tier === tier);
}

export function progress(features: readonly Feature[] = FEATURES) {
  const inScope = features.filter((f) => f.status !== "cut");
  const shipped = inScope.filter((f) => f.status === "shipped").length;
  return { shipped, total: inScope.length };
}
