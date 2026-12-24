/* Type declarations for smooth-anchor.js (added by the vela-web3 template). */
export interface SmoothAnchorOptions {
  root?: Document | Element;
  offset?: number | (() => number);
  selector?: string;
}
export function smoothAnchors(options?: SmoothAnchorOptions): () => void;
export function cleanup(): void;
export default smoothAnchors;
