// Types for count-up.js (added by the Studio template).
type Target = string | Element | ArrayLike<Element> | null | undefined;
export function countUp(target?: Target, options?: { duration?: number; locale?: string; rootMargin?: string }): () => void;
export function cleanup(): void;
export default countUp;
