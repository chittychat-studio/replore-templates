// Types for magnetic.js (added by the Studio template).
type Target = string | Element | ArrayLike<Element> | null | undefined;
export function magnetic(target?: Target, options?: { strength?: number; max?: number; innerFactor?: number; ease?: number }): () => void;
export function cleanup(): void;
export default magnetic;
