/* Type declarations for runner.js, added by the pocket-app template so TypeScript can use the
   engine without allowJs. They describe the runtime API; runner.js itself is unchanged. */

export type SceneState = "idle" | "loading" | "live" | "fallback";

export interface SceneInstance {
  start(): void;
  stop(): void;
  dispose(): void;
  render(advance?: number): void;
  resize(): void;
  setTheme(colors: Record<string, string>): void;
  setProgress(p: number): void;
  snapshot(type?: string, quality?: number): string;
  readonly running: boolean;
}

export interface SceneHandle {
  readonly ready: Promise<SceneInstance | null>;
  readonly container: Element;
  readonly instance: SceneInstance | null;
  readonly state: string | null;
  setProgress(p: number): void;
  snapshot(type?: string, quality?: number): string | null;
  destroy(): void;
}

export interface MountConfig {
  /** A name from SCENES, or a loader such as () => import("./my-scene.js"). */
  scene?: string | (() => Promise<unknown>);
  options?: Record<string, unknown>;
  fallback?: string;
  fallbackAlt?: string;
  maxDpr?: number;
  rootMargin?: string;
  group?: string | null;
  reducedMotion?: "still" | "fallback";
  onState?: (state: SceneState, handle: SceneHandle) => void;
}

export const SCENES: Record<string, () => Promise<unknown>>;
export function readTheme(el?: Element | null): Record<string, string>;
export function webglAvailable(): boolean;
export function mountScene(container: Element | null, config?: MountConfig): SceneHandle;
export function mountAll(root?: ParentNode, config?: MountConfig): SceneHandle[];
export function cleanup(): void;
