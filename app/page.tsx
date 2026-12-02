import {
  FEATURES,
  LIFECYCLE,
  V1_DUE,
  featuresByTier,
  progress,
  type Feature,
  type Tier,
} from "@/lib/scope";

const REPO_URL = "https://github.com/dishant0815/specloop";

const LOOP = [
  {
    step: "Paste notes",
    detail: "Discovery, kickoff, design review, sizing, sprint review or retro.",
  },
  {
    step: "Extract",
    detail:
      "Decisions, requirements, open questions, risks and action items, each with a verbatim quote.",
  },
  {
    step: "Review",
    detail:
      "Every item is a proposed change to one PRD section. Accept, edit or reject it.",
  },
  {
    step: "Version",
    detail:
      "Accepted changes produce the next PRD version, with a changelog and links back to the meeting.",
  },
];

const STATUS_LABEL: Record<Feature["status"], string> = {
  planned: "Planned",
  "in-progress": "Building",
  shipped: "Shipped",
  cut: "Cut",
};

function formatDue(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function FeatureList({ tier, title, blurb }: { tier: Tier; title: string; blurb: string }) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-wide text-muted uppercase">{title}</h3>
      <p className="mt-1 text-sm text-muted">{blurb}</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {featuresByTier(tier).map((f) => (
          <li key={f.id} className="flex gap-4 py-3">
            <span className="w-6 shrink-0 pt-0.5 text-right font-mono text-xs text-muted">
              {f.id}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-snug">{f.name}</p>
              <p className="mt-0.5 text-sm text-muted">{f.why}</p>
            </div>
            <span
              className={`h-fit shrink-0 rounded-full px-2 py-0.5 text-xs ${
                f.status === "shipped"
                  ? "bg-accent text-background"
                  : "border border-line text-muted"
              }`}
            >
              {STATUS_LABEL[f.status]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  const { shipped, total } = progress(FEATURES);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:py-24">
      <header>
        <p className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
          In development · {shipped} of {total} v1.0 features shipped · v1.0 due{" "}
          {formatDue(V1_DUE)}
        </p>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">SpecLoop</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Decisions get made in meetings and never reach the PRD. The spec goes stale, engineers
          build from an old version, and nobody can say when or why scope changed. SpecLoop reads
          meeting notes, proposes PRD changes that each quote the meeting they came from, and
          lets the PM accept, edit or reject every one before a new version is cut.
        </p>
        <p className="mt-4 text-sm text-muted">
          Built for a PM at a 20–200 person software company who owns one feature&apos;s PRD.{" "}
          <a className="text-accent underline underline-offset-4" href={REPO_URL}>
            Source on GitHub
          </a>
        </p>
      </header>

      <section className="mt-16" aria-labelledby="loop">
        <h2 id="loop" className="text-xl font-semibold">
          The loop
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-4">
          {LOOP.map((s, i) => (
            <li key={s.step} className="rounded-lg border border-line p-4">
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <p className="mt-1 font-medium">{s.step}</p>
              <p className="mt-2 text-sm leading-snug text-muted">{s.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted">
          The AI only proposes. Nothing enters the PRD until the PM accepts it, and items without a
          quote that exists in the notes are dropped.
        </p>
      </section>

      <section className="mt-16" aria-labelledby="lifecycle">
        <h2 id="lifecycle" className="text-xl font-semibold">
          Across the project lifecycle
        </h2>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {LIFECYCLE.map((l) => (
            <div key={l.stage} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]">
              <dt className="font-medium">{l.stage}</dt>
              <dd className="text-muted">{l.what}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16 space-y-10" aria-labelledby="scope">
        <h2 id="scope" className="text-xl font-semibold">
          v1.0 scope
        </h2>
        <FeatureList
          tier={1}
          title="Tier 1 · the core loop"
          blurb="Without these there is no product."
        />
        <FeatureList
          tier={2}
          title="Tier 2 · why it's worth building"
          blurb="Trust and traceability: what a meeting summary tool doesn't give you."
        />
      </section>

      <footer className="mt-20 border-t border-line pt-6 text-sm text-muted">
        Portfolio project on fictional data. The demo company, meetings and PRD are invented; no
        real company or personal data is used.
      </footer>
    </main>
  );
}
