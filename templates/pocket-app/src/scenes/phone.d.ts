/* Type declarations for phone.js. */
import type { SceneInstance } from "@/engine/three/runner.js";

export interface PhonePose {
  yaw: number;
  pitch: number;
}

export interface PhoneSceneOptions {
  quality?: "auto" | "high" | "low";
  maxDpr?: number;
  colors?: Record<string, string>;
  reducedMotion?: boolean;
  fill?: number;
  pose?: PhonePose;
  onQuad?: (points: number[]) => void;
}

export interface PhoneScene extends SceneInstance {
  setTarget(pose: PhonePose): void;
}

export const PHONE: {
  H: number;
  W: number;
  D: number;
  R: number;
  bezel: number;
  screenW: number;
  screenH: number;
};

export default function create(canvas: HTMLCanvasElement, opts?: PhoneSceneOptions): PhoneScene;
