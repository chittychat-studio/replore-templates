// Types for view-transitions.js (added by the Studio template so `astro check` can type its calls).
type Cleanup = () => void;
export function transition(update: () => void | Promise<void>): Promise<void>;
export function getTheme(): "light" | "dark" | "system";
export function resolvedTheme(): "light" | "dark";
export function setTheme(theme: "light" | "dark" | "system", options?: { origin?: { x: number; y: number } | MouseEvent; remember?: boolean; duration?: number }): Promise<void>;
export function initThemeToggle(button: HTMLElement | null, options?: { remember?: boolean; duration?: number }): Cleanup;
export function themeBootScript(key?: string): string;
export function enableCrossDocument(): Cleanup;
export function handOff(linkSelector: string, partSelector: string, name?: string): Cleanup;
export function cleanup(): void;
