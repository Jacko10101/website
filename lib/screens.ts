/**
 * Product screens shown on the homepage and in case studies.
 *
 * Every image here is a capture of the real interface with service names,
 * people, ticket keys, hashes, versions and figures replaced by samples
 * before capture. Values in a screenshot are never portfolio metrics.
 */
export interface Screen {
  /** Tab label in a tour. */
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  /** The one point this view makes. */
  title: string;
  description: string;
}

export const SAMPLE_CAPTION = "Real interface. Service names, people, ticket keys, versions and figures are samples.";

export const heimdallScreens: Screen[] = [
  { label: "Environments", src: "/heimdall/environments.png", width: 2880, height: 1800, alt: "Heimdall’s environments page: a build matrix of services across dev, QA, preprod and production", title: "The build GitOps asks for is only half the story.", description: "Heimdall compares it with the build the cluster is actually running, for every service in every environment. Where it has no evidence, it says so." },
  { label: "Dashboard", src: "/heimdall/dashboard.png", width: 2880, height: 1800, alt: "Heimdall’s dashboard: open tickets in each stage, typical time between stages and the latest deploys", title: "How much work is in each stage, and how long it waits.", description: "Open tickets by stage, the typical time from one stage to the next, and the newest deploys with their status, tests and tickets." },
  { label: "A ticket", src: "/heimdall/ticket.png", width: 2880, height: 1800, alt: "A ticket in Heimdall: done, where it runs in each environment, its test evidence and history", title: "Start with the change you are looking for.", description: "Which environments run it, since when, and whether the tests that count were run against this ticket’s own build." },
  { label: "Security", src: "/heimdall/security.png", width: 2880, height: 1800, alt: "Heimdall’s security page: one sentence of what to merge first, then fixes grouped by what to do", title: "It leads with what to do.", description: "The Security page reads the daily scans of main and Nightshift’s fixes, then says in one sentence what to merge first. It does not vouch for a service it cannot see." },
];

export const nightshiftScreens: Screen[] = [
  { label: "Security fixes", src: "/nightshift/security-fixes.png", width: 2880, height: 1800, alt: "Nightshift’s security fixes: one row per fix, with each repository placed on a track from found to production", title: "One row per fix, from found to production.", description: "A fix is one ticket and one pull request per repository. Each row shows how far it has reached in every repository, and whose move it is." },
  { label: "Pipeline bumps", src: "/nightshift/pipeline-bumps.png", width: 2880, height: 1800, alt: "Nightshift’s pipeline bumps: the current shared pipeline versions and each repository’s pull request to move to them", title: "A pipeline release becomes a pull request in every repository.", description: "Nightshift opens the bump, waits for the repository’s own pipeline and asks for a review only once it has passed. Only pipeline files change." },
  { label: "Overview", src: "/nightshift/overview.png", width: 2880, height: 1800, alt: "Nightshift’s overview: four areas of work and a grid of which capabilities are on in each repository", title: "What it did, and what is waiting on people.", description: "Four areas of work, then every repository and what is switched on there. Turning a capability on for a repository is a line of config, not a release." },
];

export interface Figure { src: string; width: number; height: number; alt: string; caption: string }

/** Figures placed inside a case study, keyed by `<project>/<section id>`. */
export const caseFigures: Record<string, Figure[]> = {
  "heimdall/approach": [
    { src: "/heimdall/ticket-journey.png", width: 1824, height: 709, alt: "One ticket in Heimdall: done, shipped to production, with the date it reached each environment", caption: "One ticket: is it done, and when did it reach each environment? The ticket, person and service are samples." },
  ],
  "heimdall/evidence": [
    { src: "/heimdall/deploy-evidence.png", width: 1824, height: 908, alt: "A deploy’s page in Heimdall asking “Did it work?”: tests passed, seen running, no alerts while the build ran", caption: "Every deploy has a page that asks one question. Tests, whether the build was seen running, and alerts while it ran. Sample service and figures." },
  ],
  "heimdall/result": [
    { src: "/heimdall/changes-ahead.png", width: 2880, height: 1800, alt: "Heimdall’s changes ahead of prod: what each environment has that production does not", caption: "Changes ahead of prod: what each environment has that production does not, and what a promotion would carry. Names, tickets and figures are samples." },
  ],
  "nightshift/approach": [
    { src: "/nightshift/fix-row.png", width: 2704, height: 402, alt: "One security fix in Heimdall: three repositories placed along a track from found to production", caption: "The same path in the product: one fix, three repositories, and whose move it is. Names, ticket keys and versions are samples." },
  ],
  "nightshift/result": [
    { src: "/nightshift/schedules.png", width: 2704, height: 876, alt: "Nine Nightshift capabilities with their schedules and a strip of recent runs for each", caption: "The nine capabilities and their schedules, as Heimdall shows them. Each mark is a run, and the bright ones changed something. Most runs find nothing to do, and that is the point." },
  ],
  "pipeline-platform/decisions": [
    { src: "/sentry/fleet-2026.png", width: 1456, height: 770, alt: "Sentry’s fleet dashboard: post-deploy test gates for each service", caption: "Sentry, the post-deploy test dashboard. Each card is a service’s latest PostSync run. Names are samples." },
  ],
};

/** Thumbnails on the work index. `nightshift` is undefined until a screen exists. */
export const projectCovers: Record<string, { src: string; width: number; height: number } > = {
  heimdall: { src: "/heimdall/environments.png", width: 2880, height: 1800 },
  nightshift: { src: "/nightshift/security-fixes.png", width: 2880, height: 1800 },
};
