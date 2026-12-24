// Types for runner.js (added by the Studio template).
export interface SceneHandle {
  ready: Promise<unknown>;
  container: HTMLElement;
  readonly instance: unknown;
  readonly state: string | null;
  setProgress(p: number): void;
  snapshot(type?: string, quality?: number): string | null;
  destroy(): void;
}
export interface MountConfig {
  scene?: string | (() => Promise<unknown>);
  options?: Record<string, unknown>;
  fallback?: string;
  fallbackAlt?: string;
  maxDpr?: number;
  rootMargin?: string;
  group?: string | null;
  reducedMotion?: "still" | "fallback";
  onState?: (state: string, handle: SceneHandle) => void;
}
export const SCENES: Record<string, () => Promise<unknown>>;
export function readTheme(el?: Element | null): Record<string, string>;
export function webglAvailable(): boolean;
export function mountScene(container: HTMLElement | null, config?: MountConfig): SceneHandle;
export function mountAll(root?: ParentNode, config?: MountConfig): SceneHandle[];
export function cleanup(): void;
