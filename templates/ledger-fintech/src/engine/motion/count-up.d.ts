/* Type declarations for count-up.js (added by the pocket-app template). */
export interface CountUpOptions {
  duration?: number;
  locale?: string;
  rootMargin?: string;
}
export function countUp(target?: string | Element | ArrayLike<Element>, options?: CountUpOptions): () => void;
export function cleanup(): void;
export default countUp;
