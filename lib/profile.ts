/**
 * Personal facts that only Jack can supply, in one place.
 * Anything set to `null` simply doesn't render — the site never shows a
 * placeholder. Fill these in as they become real; each is marked TODO(jack).
 */

export interface Testimonial {
  quote: string;
  /** e.g. "Engineering Manager, [company or 'a UK IoT company']" */
  attribution: string;
}

export const profile = {
  /**
   * How the site talks about availability. Neutral while Jack is a permanent
   * employee: it says where he works and how to reach him, nothing about
   * roles, start dates, relocation or sponsorship. To switch the job-search
   * signals back on, set `seeking` to true and fill the strings below; the
   * contact page, footer, terminal and metadata all read from here.
   */
  seeking: false,
  availability: {
    /** One-liner used in the terminal and social cards. */
    short: "Platform Engineer at Loweconex",
    /** The line on the contact page. */
    status: "Platform Engineer at Loweconex",
    /** Sentence form, for the contact strip and meta descriptions. */
    sentence:
      "Questions about the work here, or about platform engineering, are welcome.",
  },

  /** Rendered on the contact page only when `seeking` is true. */
  lookingFor: {
    roles:
      "Platform engineering · developer experience · observability · AI infrastructure",
    locations: "Northern Ireland",
    workRights:
      "Irish and British citizen, with the right to work in Ireland, the UK and the EU.",
  },

  /**
   * The seniority signal in one line, on the first screen. The figures are
   * the ones in lib/experience.ts: five engineers when I joined, around forty now.
   */
  tenure: "Building platforms, developer tools and AI services",

  msc: {
    label: "MSc AI",
    status: "completed 2026",
    result: "Distinction" as string | null,
  },

  // TODO(jack): one quoted line from an EM or teammate transforms the site.
  // e.g. { quote: "…", attribution: "Engineering Manager, a UK IoT company" }
  testimonial: null as Testimonial | null,

};
