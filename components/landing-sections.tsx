import type { ReactNode } from "react";
import Link from "next/link";
import { TicketJourney } from "@/components/live/ticket-journey";
import { FixTrack } from "@/components/live/fix-track";
import { AskClarity } from "@/components/live/ask-clarity";
import { profile } from "@/lib/profile";

function Panel({ id, kind, title, pitch, text, children }: { id: string; kind: string; title: string; pitch: string; text: string; children: ReactNode }) {
  return <article className="project-panel" data-project={id} aria-labelledby={`panel-${id}`}>
    <div className="panel-copy">
      <p className="panel-kind">{kind}</p>
      <h2 id={`panel-${id}`}>{title}</h2>
      <p className="panel-pitch">{pitch}</p>
      <p className="panel-text">{text}</p>
      <Link href={`/projects/${id}`} className="text-link">Read the case study</Link>
    </div>
    <div className="panel-live">{children}</div>
  </article>;
}

const more = [
  { id: "pipeline-platform", title: "Delivery platform", line: "Shared pipelines for 25 repositories, and tests that run after every deploy." },
  { id: "observability", title: "Observability", line: "Metrics, logs and traces that link to each other. Alerts that link to runbooks." },
  { id: "ai-gateway", title: "AI gateway", line: "One door to the models, with a key, a budget and a usage record per consumer." },
  { id: "ml-scheduler", title: "Kubernetes recovery", line: "My MSc: what should come back first when a node dies and not everything fits?" },
  { id: "smart-home", title: "The homelab", line: "A Raspberry Pi cluster that runs the lights in my flat, internet or no internet." },
];

export function LandingWork() {
  return <section id="work" className="home-work container" aria-label="Selected work">
    <Panel id="heimdall" kind="Developer tooling · in production" title="Heimdall" pitch="Where has my change got to?" text="One place that follows every ticket across 30 services and four environments, and says so when something is not what it seems.">
      <TicketJourney />
    </Panel>
    <Panel id="nightshift" kind="Engineering automation · running" title="Nightshift" pitch="The upkeep nobody owns." text="It keeps about 25 repositories patched and current, and follows each fix to production. It does everything except merge. Go on, it is waiting for you.">
      <FixTrack />
    </Panel>
    <Panel id="clarity" kind="Customer AI · in production" title="Clarity" pitch="Ask the database in plain English." text="Customers ask a question and get an answer they can check, with the SQL beside it. I took it from a colleague’s prototype into production.">
      <AskClarity />
    </Panel>
    <div className="more-work">
      <h2>And underneath all that</h2>
      <div className="more-grid">
        {more.map(item => <Link key={item.id} href={`/projects/${item.id}`} className="more-card" data-project={item.id}><strong>{item.title}</strong><span>{item.line}</span></Link>)}
        <Link href="/lab" className="more-card more-lab"><strong>The lab</strong><span>Take an on-call shift, or query this site with SQL. Mostly for fun.</span></Link>
      </div>
    </div>
  </section>;
}

export function LandingAfterHours() { return null; }

export function LandingContact() {
  return <section className="container" aria-labelledby="contact-strip-title"><div className="contact-strip"><div><h2 id="contact-strip-title">Say hello.</h2><p>{profile.availability.sentence}</p></div><Link href="/contact" className="button-primary">Get in touch</Link></div></section>;
}
