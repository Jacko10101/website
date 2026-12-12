"use client";

import { useId, useState } from "react";

/** The four containers of a run where a model writes code, and what each one holds. */
const stages = [
  { name: "Prepare", holds: "Jira and Bitbucket tokens", heading: "Only a trusted person can start a run.", detail: "Nightshift checks who queued the ticket and who has edited it since, claims the work and prepares a clean workspace. A request from anyone outside the repository’s reviewers is declined once, with a note.", boundary: "Untrusted requester → nothing runs" },
  { name: "Implement", holds: "One scoped model key", heading: "The model works with nothing worth stealing.", detail: "This container has a model key for this capability and nothing else: no Jira, no Bitbucket, no cloud credentials. Before it starts, it proves it cannot reach cloud metadata or the cluster API.", boundary: "Reachable metadata or cluster API → refuses to start" },
  { name: "Verify", holds: "No credentials", heading: "Rebuild the change from a clean checkout.", detail: "A separate container reconstructs the proposed change from a pristine baseline and runs the checks reviewed for that repository. It does not take the model’s word for anything.", boundary: "Failed checks → nothing is published" },
  { name: "Publish", holds: "Bitbucket token", heading: "A tested draft, and a person decides.", detail: "The publisher re-checks the scope and the claim, scans the change for secrets and opens a draft pull request with the run record. An engineer reviews it. Nightshift never merges.", boundary: "Always a draft · a person merges" },
];

export function DeliveryWalkthrough() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const stage = stages[selected];
  return <div className="delivery-walkthrough">
    <div className="walkthrough-label"><span className="overline">Nightshift / when a model writes code</span><span>Workflow illustration</span></div>
    <p className="walkthrough-instruction">Four containers, run in sequence. Select one to see what it holds.</p>
    <div className="walkthrough-stages" role="group" aria-label="Run stages">{stages.map((item, index) => <button key={item.name} type="button" aria-pressed={selected === index} aria-controls={id} onClick={() => setSelected(index)}><span>0{index + 1}</span>{item.name}<span aria-hidden>{index === 3 ? "↗" : "→"}</span></button>)}</div>
    <div id={id} className="walkthrough-detail" aria-live="polite"><p className="walkthrough-holds"><span>Holds</span>{stage.holds}</p><h3>{stage.heading}</h3><p>{stage.detail}</p><p className="walkthrough-boundary">{stage.boundary}</p></div>
  </div>;
}
