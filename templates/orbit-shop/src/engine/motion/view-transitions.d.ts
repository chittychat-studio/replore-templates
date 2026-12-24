/* Type declarations for view-transitions.js, written for this template. */
export type ThemeName = "light" | "dark" | "system";
export interface ThemeOptions {
  origin?: { clientX: number; clientY: number } | { x: number; y: number };
  remember?: boolean;
  duration?: number;
}
export function transition(update: () => void | Promise<void>): Promise<void>;
export function getTheme(): ThemeName;
export function resolvedTheme(): "light" | "dark";
export function setTheme(theme: ThemeName, options?: ThemeOptions): Promise<void>;
export function initThemeToggle(button: HTMLElement | null, options?: Omit<ThemeOptions, "origin">): () => void;
export function themeBootScript(key?: string): string;
export function enableCrossDocument(): () => void;
export function handOff(linkSelector: string, partSelector: string, name?: string): () => void;
export function cleanup(): void;
