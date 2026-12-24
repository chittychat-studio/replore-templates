/* Type declarations for reveal.js (Aurora template). */
export interface RevealOptions {
  root?: ParentNode;
  rootMargin?: string;
  threshold?: number;
  animateVisible?: boolean;
}
export function reveal(target?: string | Element | Iterable<Element>, options?: RevealOptions): () => void;
export function cleanup(): void;
export default reveal;
