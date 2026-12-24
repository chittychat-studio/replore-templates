/* Type declarations for view-transitions.js (added by the pocket-app template). */
export type ThemeName = "light" | "dark" | "system";
export interface SetThemeOptions {
  origin?: { clientX: number; clientY: number } | { x: number; y: number };
  remember?: boolean;
  duration?: number;
}
export function transition(update: () => void | Promise<void>): Promise<void>;
export function getTheme(): ThemeName | string;
export function resolvedTheme(): "light" | "dark" | string;
export function setTheme(theme: ThemeName, options?: SetThemeOptions): Promise<void>;
export function initThemeToggle(button: HTMLElement | null, options?: SetThemeOptions): () => void;
export function themeBootScript(key?: string): string;
export function enableCrossDocument(): () => void;
export function handOff(linkSelector: string, partSelector: string, name?: string): () => void;
export function cleanup(): void;
