import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { caseStories } from "@/lib/case-studies";
import { CaseEvidence } from "@/components/case-evidence";
import { SectionInserts } from "@/components/case-inserts";
import { ContactCTA } from "@/components/contact-cta";
import { MotionProvider } from "@/components/motion-provider";

const demoTitles: Record<string, string> = {
  heimdall: "Follow a ticket through the environments",
  clarity: "Explore the query controls",
  "ai-gateway": "Trace a request through the gateway",
  "ml-scheduler": "Explore the label-mismatch experiment",
};

export function WorkCaseStudy({ id, children, titleStyle }: { id: string; children?: ReactNode; titleStyle?: CSSProperties }) {
  const story = caseStories[id];
  const next = caseStories[story.next];
  const minutes = Math.max(3, Math.ceil(story.sections.flatMap(s => s.paragraphs).join(" ").split(/\s+/).length / 200));
  const schema = { "@context": "https://schema.org", "@type": "TechArticle", headline: `${story.title}: ${story.headline}`, description: story.intro, author: { "@type": "Person", name: "Jack Devlin", url: "https://www.devlinops.com" } };
  const exhibit = children && <section id="try-it" className="case-exhibit"><div className="exhibit-heading"><p className="overline">{id === "ml-scheduler" ? "Recorded data / separate experiment" : "Interactive example / sample data"}</p><h2>{demoTitles[id]}</h2><p>{id === "ml-scheduler" ? "Five recorded pairs from the separate label-mismatch experiment. Select a run to compare the schedulers." : "Use the controls to explore the behaviour. This demonstration uses sample data and is not connected to customer systems."}</p></div><div className="ink-surface exhibit-frame"><MotionProvider>{children}</MotionProvider></div></section>;
  return <div className="folio-surface"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><article className="work-case container">
    <header id="overview" className="work-case-header">
      <div className="case-breadcrumb"><Link href="/projects" className="case-back">← All work</Link><span>{minutes} minute read{children ? " + interactive example" : ""}</span></div>
      <div className="case-eyebrow"><span className="overline">{story.category} / {story.context}</span><span className={story.status === "Production" || story.status === "Running" ? "production-status" : "project-status"}>{story.status}</span></div>
      <h1 style={titleStyle}>{story.title}</h1><p className="case-headline">{story.headline}</p>
      <div className="case-summary"><p className="case-intro">{story.intro}</p><div className="case-outcome"><p className="overline">{id === "ml-scheduler" ? "Recorded result" : id === "smart-home" ? "In daily use" : "The result"}</p><p>{story.takeaway}</p></div></div>
      <dl className="case-facts"><div><dt>My contribution</dt><dd>{story.role}</dd></div><div><dt>Built with</dt><dd>{story.stack.join(" · ")}</dd></div></dl>
      <nav className="case-jumps" aria-label="Reading options"><a href="#problem">Read the decisions <span aria-hidden>↓</span></a>{children && <a href="#try-it">{id === "ml-scheduler" ? "Explore recorded runs" : "Try the example"} <span aria-hidden>↓</span></a>}</nav>
    </header>
    <details className="case-mobile-contents"><summary>In this case study <span aria-hidden>+</span></summary><nav aria-label="Case study sections">{story.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}{children && <a href="#try-it">{id === "ml-scheduler" ? "Recorded runs" : "Interactive example"}</a>}</nav></details>
    <div className="case-lead-evidence"><CaseEvidence id={id} /></div>
    <div className="case-reading-layout"><aside className="case-contents"><p className="overline">In this case study</p><nav aria-label="In this case study"><a href="#overview">Overview</a>{story.sections.map((section, i) => <a key={section.id} href={`#${section.id}`}><span>0{i + 1}</span>{section.title}</a>)}{children && <a href="#try-it">{id === "ml-scheduler" ? "Recorded runs" : "Interactive example"}</a>}</nav><Link href="/projects" className="text-link">All projects ↗</Link></aside>
      <div className="case-prose">{story.sections.map((section, index) => <section id={section.id} key={section.id}><p className="overline">0{index + 1} / {id === "ml-scheduler" ? "Research notes" : "Engineering notes"}</p><h2>{section.title}</h2>{section.paragraphs.map(p => <p key={p}>{p}</p>)}
        <SectionInserts id={id} section={section.id} />
        {section.id === (id === "ml-scheduler" ? "result" : "approach") && exhibit}
      </section>)}</div>
    </div>
    <Link href={`/projects/${story.next}`} className="case-next"><div><span className="overline">Related work / {next.category}</span><h2>{next.title}</h2><p>{next.headline}</p></div><span aria-hidden>↗</span></Link>
  </article><ContactCTA /></div>;
}
