/* Type declarations for runner.js, written for this template (the engine ships plain ES modules). */

export interface SceneInstance {
  start(): void;
  stop(): void;
  dispose(): void;
  setTheme(colors: Record<string, string>): void;
  render(advance?: number): void;
  resize(): void;
  setProgress(p: number): void;
  snapshot(type?: string, quality?: number): string;
  readonly running: boolean;
}

export type SceneCreate = (
  canvas: HTMLCanvasElement,
  opts: Record<string, unknown>,
) => SceneInstance | Promise<SceneInstance>;

export type SceneLoader = () => Promise<{ default?: SceneCreate; create?: SceneCreate }>;

export type SceneState = "idle" | "loading" | "live" | "fallback";

export interface SceneHandle<I extends SceneInstance = SceneInstance> {
  readonly ready: Promise<I | null>;
  readonly container: Element;
  readonly instance: I | null;
  readonly state: SceneState | null;
  setProgress(p: number): void;
  snapshot(type?: string, quality?: number): string | null;
  destroy(): void;
}

export interface MountConfig {
  scene?: string | SceneLoader;
  options?: Record<string, unknown>;
  fallback?: string;
  fallbackAlt?: string;
  maxDpr?: number;
  rootMargin?: string;
  group?: string | null;
  reducedMotion?: "still" | "fallback";
  onState?: (state: SceneState, handle: SceneHandle | null) => void;
}

export const SCENES: Record<string, SceneLoader>;
export function readTheme(el?: Element | null): Record<string, string>;
export function webglAvailable(): boolean;
export function mountScene<I extends SceneInstance = SceneInstance>(
  container: Element | null,
  config?: MountConfig,
): SceneHandle<I>;
export function mountAll(root?: ParentNode, config?: MountConfig): SceneHandle[];
export function cleanup(): void;
