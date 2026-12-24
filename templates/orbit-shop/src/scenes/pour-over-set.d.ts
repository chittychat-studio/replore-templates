/* Type declarations for pour-over-set.js (the scene is plain JavaScript so it runs anywhere the engine runs). */
import type { SceneInstance } from "@/engine/three/runner";

export interface PourOverVariant {
  /** Glaze colour of the dripper, as #rrggbb. */
  glaze?: string;
  /** Colour of the wooden collar on the server, as #rrggbb. */
  collar?: string;
  /** Glaze roughness, 0 (gloss) to 1 (matte). */
  roughness?: number;
  /** Size of the whole set; 1 is the four-cup size. */
  scale?: number;
}

export interface PourOverOptions {
  mode?: "hero" | "story";
  variant?: PourOverVariant;
  ground?: "bg" | "surface";
  speed?: number;
  quality?: "auto" | "high" | "low";
}

export interface PourOverScene extends SceneInstance {
  setVariant(variant: PourOverVariant): void;
  setFocus(index: number): void;
  nudge(direction: number): void;
}

export default function create(canvas: HTMLCanvasElement, opts?: Record<string, unknown>): PourOverScene;
