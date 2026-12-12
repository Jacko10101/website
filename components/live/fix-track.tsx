"use client";

import { useEffect, useState } from "react";
import { useLive } from "./use-live";

/**
 * Nightshift in miniature. It finds the fix, files one ticket, opens the pull
 * request and waits for the pipelines. Then it stops, because a person merges.
 * Here the visitor is that person. An illustration with sample names.
 */
const STAGES = ["Found", "Ticket", "Fix PR", "Checks", "Merge", "QA", "Prod"];
const MERGE = 4;
const fixes = [
  { name: "Logback 1.5.19", notes: ["The daily scan of main found a vulnerable library.", "One ticket for the fix, however many findings it covers.", "A draft pull request that only changes the version.", "Every pipeline passed and the scan no longer reports it."] },
  { name: "Spring Boot patch", notes: ["The daily scan found three findings with one cure.", "Three findings, one fix, one ticket.", "A patch release of the framework covers all three.", "Every pipeline passed. Reviewers added."] },
  { name: "Netty pin", notes: ["The daily scan found a library no patch release covers yet.", "One ticket for the fix.", "A pin, which Nightshift removes once the framework catches up.", "Every pipeline passed and the scan no longer reports it."] },
];
const AFTER = ["QA is running the merge commit. Ticket moved to Ready for QA.", "Production is running it. Ticket closed, with a note saying why."];

export function FixTrack() {
  const { ref, running, reduced } = useLive<HTMLDivElement>();
  const [fix, setFix] = useState(0);
  const [stage, setStage] = useState(0);
  const [waited, setWaited] = useState(false);
  const at = reduced && stage < MERGE ? MERGE : stage;
  const waiting = at === MERGE;
  const finished = at === STAGES.length - 1;

  useEffect(() => {
    if (!running || stage === MERGE) return;
    const timer = setTimeout(() => {
      if (stage === STAGES.length - 1) { setFix((fix + 1) % fixes.length); setStage(0); setWaited(false); }
      else setStage(stage + 1);
    }, stage === STAGES.length - 1 ? 3800 : stage > MERGE ? 1900 : 1500);
    return () => clearTimeout(timer);
  }, [running, fix, stage]);

  useEffect(() => {
    if (!running || stage !== MERGE) return;
    const timer = setTimeout(() => setWaited(true), 9000);
    return () => clearTimeout(timer);
  }, [running, stage]);

  const note = waiting
    ? (waited ? "Still waiting. Nightshift reminds once a working day. It does not nag, and it does not merge." : "Checked, ready, reviewers added. Nightshift never merges. That part is yours.")
    : at > MERGE ? AFTER[at - MERGE - 1] : fixes[fix].notes[at];

  return <div ref={ref} className="live live-fix" data-waiting={waiting}>
    <div className="fix-track" style={{ ["--at" as string]: at / (STAGES.length - 1) }}>
      <span className="fix-line" aria-hidden><i /></span>
      <span className="fix-pill" aria-hidden>{fixes[fix].name}</span>
      <ol>{STAGES.map((name, i) => <li key={name} data-reached={i <= at} data-here={i === at} data-person={i === MERGE}>{name}</li>)}</ol>
    </div>
    <div className="fix-foot">
      <p className="live-note" aria-live="polite">{note}</p>
      {waiting ? <button type="button" className="fix-merge" onClick={() => setStage(MERGE + 1)}>Merge it</button> : finished ? <span className="fix-done">Done</span> : null}
    </div>
  </div>;
}
