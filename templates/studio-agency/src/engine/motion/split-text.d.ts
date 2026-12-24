// Types for split-text.js (added by the Studio template).
type Target = string | Element | ArrayLike<Element> | null | undefined;
export interface SplitResult { el: Element; words: HTMLElement[]; lines: HTMLElement[][]; chars: HTMLElement[]; revert(): void; measure?(): HTMLElement[][]; }
export function splitText(el: Element | null, options?: { by?: "words" | "lines" | "chars" }): SplitResult;
export function revealText(target?: Target, options?: { by?: "words" | "lines" | "chars"; on?: "view" | "load"; duration?: number; delay?: number; lineStagger?: number; wordStagger?: number; charStagger?: number; rootMargin?: string }): () => void;
export function cleanup(): void;
export default revealText;
