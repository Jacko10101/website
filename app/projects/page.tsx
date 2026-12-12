import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { inReadingOrder } from "@/lib/projects";
import { projectCovers } from "@/lib/screens";
import { ContactCTA } from "@/components/contact-cta";

export const metadata: Metadata = {
  title: "Work", alternates: { canonical: "/projects" },
  description: "Eight case studies covering my work at Loweconex, MSc research and homelab.",
  openGraph: { title: "Work · Jack Devlin", description: "Delivery pipelines, monitoring, developer tools, AI services, Kubernetes research and the homelab.", url: "/projects" },
};

const previews: Record<string, { src: string; width: number; height: number }> = {
  heimdall: projectCovers.heimdall,
  nightshift: projectCovers.nightshift,
  clarity: { src: "/clarity/answer-with-sql.png", width: 2000, height: 1025 },
  "pipeline-platform": { src: "/sentry/fleet-2026.png", width: 1456, height: 770 },
  observability: { src: "/dashboards/node-metrics.png", width: 3450, height: 1496 },
};
/** Projects without a screen get a line of their own instead of a fake one. */
const plates: Record<string, string> = {
  nightshift: "A person merges every change.",
  "ai-gateway": "One key per consumer.",
  "smart-home": "The lights work offline.",
};
export default function ProjectsPage() {
  return <div className="folio-surface"><div className="container interior-page work-index">
    <header className="page-intro index-intro"><div><p className="overline">Selected systems / 2024–2026</p><h1>The work.</h1></div><p>Six projects at Loweconex, research at Queen’s, and a cluster at home. Start with Heimdall and Nightshift: one shows where every change has reached, the other does the upkeep and reports into it.</p></header>
    <div className="project-list">{inReadingOrder().map((project, index) => <Link key={project.id} href={project.href} className="project-row">
      <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
      <div className={`project-preview preview-${project.id}`}>{previews[project.id] ? <Image {...previews[project.id]} alt="" sizes="(max-width: 767px) 0px, 280px" /> : project.id === "ml-scheduler" ? <span className="preview-bars" aria-hidden><i style={{ height: "79.1%" }}><b>79.1</b></i><i style={{ height: "84.9%" }}><b>84.9</b></i></span> : <span>{plates[project.id]}</span>}</div>
      <div className="project-row-copy"><p className="overline">{project.docType}</p><h2 style={{ viewTransitionName: `title-${project.id}` }}>{project.title}</h2><p>{project.subtitle}</p><p className="project-contribution">{project.context}</p></div>
      <div className="project-row-end"><span className={project.status === "production" ? "production-status" : "project-status"}>{project.statusLabel}</span><span aria-hidden>↗</span></div>
    </Link>)}</div>
  </div><ContactCTA /></div>;
}
