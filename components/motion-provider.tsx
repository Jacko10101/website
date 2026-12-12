"use client";

import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";

/**
 * Makes every framer-motion animation on the site honour the user's
 * `prefers-reduced-motion` setting. framer animates via JS/WAAPI, so the CSS
 * `@media (prefers-reduced-motion)` block in globals.css can't reach it —
 * `reducedMotion="user"` disables transform/layout animation for those users.
 * Mounted around exhibits so the homepage does not load this library.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
