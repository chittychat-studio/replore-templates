/* Type declarations for reveal.js, written for this template. */
export interface RevealOptions {
  root?: ParentNode;
  rootMargin?: string;
  threshold?: number;
  animateVisible?: boolean;
}
export function reveal(target?: string | Element | ArrayLike<Element>, options?: RevealOptions): () => void;
export function cleanup(): void;
export default reveal;
