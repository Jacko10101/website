/**
 * One security fix from scan to production, as Nightshift carries it.
 * An illustration of the workflow, not live data. The merge is the one step
 * Nightshift never takes, so it is the one drawn differently.
 */
const steps = [
  { name: "Scan", who: "nightshift", detail: "The scheduled scan of main finds a vulnerable library." },
  { name: "Ticket", who: "nightshift", detail: "One ticket per fix, however many findings it covers." },
  { name: "Draft PR", who: "nightshift", detail: "A patch release where one exists. A pin only when nothing else covers it." },
  { name: "Pipelines", who: "nightshift", detail: "Every pipeline on the PR has to pass before anyone is asked." },
  { name: "Ready", who: "nightshift", detail: "Out of draft, reviewers added, with what changed and why." },
  { name: "Merge", who: "person", detail: "A person reads it and merges. Nightshift never does." },
  { name: "QA", who: "nightshift", detail: "The ticket moves when QA is running the merge commit." },
  { name: "Production", who: "nightshift", detail: "Done when production runs it, with a comment saying why." },
] as const;

export function FixFlow({ heading = "A fix, start to finish" }: { heading?: string }) {
  return <figure className="fix-flow">
    <figcaption><span className="overline">Nightshift / security fix</span><strong>{heading}</strong><span className="fix-flow-key"><i data-who="nightshift" aria-hidden /> Nightshift <i data-who="person" aria-hidden /> A person</span></figcaption>
    <ol>{steps.map((step, index) => <li key={step.name} data-who={step.who}><span className="fix-flow-index">{String(index + 1).padStart(2, "0")}</span><strong>{step.name}</strong><p>{step.detail}</p></li>)}</ol>
    <p className="fix-flow-note">Workflow illustration. The ticket only moves when a run has seen the evidence for the move.</p>
  </figure>;
}
