/* Type declarations for view-transitions.js (Aurora template). */
export type ThemeChoice = "light" | "dark" | "system";
export type Origin = { clientX: number; clientY: number } | { x: number; y: number };
export function transition(update: () => void | Promise<void>): Promise<void>;
export function getTheme(): ThemeChoice;
export function resolvedTheme(): "light" | "dark";
export function setTheme(theme: ThemeChoice, options?: { origin?: Origin; remember?: boolean; duration?: number }): Promise<void>;
export function initThemeToggle(button: HTMLElement | null, options?: { remember?: boolean; duration?: number }): () => void;
export function themeBootScript(key?: string): string;
export function enableCrossDocument(): () => void;
export function handOff(linkSelector: string, partSelector: string, name?: string): () => void;
export function cleanup(): void;
