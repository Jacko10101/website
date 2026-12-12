import { profile } from "@/lib/profile";
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "About · Jack Devlin";

export default function Image() {
  return renderOgImage({
    theme: "folio",
    eyebrow: "ABOUT",
    title: "A little context.",
    subtitle:
      `${profile.availability.short}. Where I've worked, what I studied and the tools I work with.`,
  });
}
