/* Type declarations for count-up.js (Aurora template). */
export interface CountUpOptions {
  duration?: number;
  locale?: string;
  rootMargin?: string;
}
export function countUp(target?: string | Element | Iterable<Element>, options?: CountUpOptions): () => void;
export function cleanup(): void;
export default countUp;
