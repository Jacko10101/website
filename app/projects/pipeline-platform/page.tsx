import type { Metadata } from "next";
import { WorkCaseStudy } from "@/components/work-case-study";
import { caseStories } from "@/lib/case-studies";

const story = caseStories["pipeline-platform"];
export const metadata: Metadata = {
  title: story.title, description: story.intro,
  alternates: { canonical: "/projects/pipeline-platform" },
  openGraph: { title: `${story.title} · Jack Devlin`, description: story.headline, url: "/projects/pipeline-platform" },
};

export default function Page() {
  return (
    <WorkCaseStudy id="pipeline-platform" titleStyle={{ viewTransitionName: "title-pipeline-platform" }} />
  );
}
