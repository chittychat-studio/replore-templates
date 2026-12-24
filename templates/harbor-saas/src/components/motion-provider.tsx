"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Motion (motion/react) settings for the whole site: under the visitor's reduced motion setting,
 * every Motion animation drops its transform travel and keeps only opacity changes.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
