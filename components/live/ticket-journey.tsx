"use client";

import { useEffect, useState } from "react";
import { useLive } from "./use-live";

/**
 * Heimdall in miniature: one ticket travelling through the environments,
 * with the evidence Heimdall would show at each stop. An illustration with
 * sample tickets, drawn in Heimdall's own shapes.
 */
const ENVS = ["Dev", "QA", "Preprod", "Prod"];
type Step = { env: number; tone: "ok" | "warn"; note: string };
const journeys: { key: string; title: string; steps: Step[] }[] = [
  { key: "APP-4701", title: "Device transfers between accounts", steps: [
    { env: 0, tone: "ok", note: "Merged and running in dev. 45 of 45 tests passed." },
    { env: 1, tone: "ok", note: "QA is running the same build. Tests passed there too." },
    { env: 2, tone: "ok", note: "Promoted to preprod and seen running." },
    { env: 3, tone: "ok", note: "Production is running it. Done." },
  ] },
  { key: "APP-4688", title: "Paging for site lookups", steps: [
    { env: 0, tone: "ok", note: "Merged and running in dev." },
    { env: 1, tone: "warn", note: "ArgoCD says healthy. The new pod is crash-looping, so Heimdall says it is not." },
    { env: 1, tone: "ok", note: "A fixed build is running in QA. Tests passed." },
    { env: 2, tone: "ok", note: "Promoted to preprod and seen running." },
    { env: 3, tone: "ok", note: "Production is running it. Done." },
  ] },
  { key: "APP-4712", title: "Retry failed exports", steps: [
    { env: 0, tone: "ok", note: "Merged and running in dev." },
    { env: 1, tone: "ok", note: "Running in QA." },
    { env: 1, tone: "warn", note: "A later deploy took this change back out of QA. Heimdall shows which one." },
    { env: 1, tone: "ok", note: "Redone on main and back in QA." },
    { env: 2, tone: "ok", note: "Promoted to preprod and seen running." },
    { env: 3, tone: "ok", note: "Production is running it. Done." },
  ] },
];

export function TicketJourney() {
  const { ref, running, reduced } = useLive<HTMLDivElement>();
  const [ticket, setTicket] = useState(0);
  const [step, setStep] = useState(0);
  const journey = journeys[ticket];
  const index = reduced ? journey.steps.length - 1 : Math.min(step, journey.steps.length - 1);
  const current = journey.steps[index];
  const done = current.env === 3;

  useEffect(() => {
    if (!running) return;
    const last = step >= journeys[ticket].steps.length - 1;
    const timer = setTimeout(() => {
      if (last) { setTicket((ticket + 1) % journeys.length); setStep(0); }
      else setStep(step + 1);
    }, last ? 3600 : 2100);
    return () => clearTimeout(timer);
  }, [running, ticket, step]);

  return <div ref={ref} className="live live-journey" data-tone={current.tone}>
    <div className="live-tabs" role="group" aria-label="Follow a ticket">{journeys.map((item, i) => <button key={item.key} type="button" aria-pressed={ticket === i} onClick={() => { setTicket(i); setStep(0); }}>{item.key}</button>)}</div>
    <div className="journey-head"><strong>{journey.title}</strong><span className="journey-state">{done ? "Done" : current.tone === "warn" ? "Needs a look" : `In ${ENVS[current.env].toLowerCase()}`}</span></div>
    <div className="journey-track" style={{ ["--at" as string]: current.env / 3 }}>
      <span className="journey-line" aria-hidden><i /></span>
      <span className="journey-dot" aria-hidden />
      <ol>{ENVS.map((env, i) => <li key={env} data-reached={i <= current.env} data-here={i === current.env}>{env}</li>)}</ol>
    </div>
    <p className="live-note" aria-live="polite">{current.note}</p>
  </div>;
}
