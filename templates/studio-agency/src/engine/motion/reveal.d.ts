// Types for reveal.js (added by the Studio template).
type Target = string | Element | ArrayLike<Element> | null | undefined;
export function reveal(target?: Target, options?: { root?: ParentNode; rootMargin?: string; threshold?: number; animateVisible?: boolean }): () => void;
export function cleanup(): void;
export default reveal;
