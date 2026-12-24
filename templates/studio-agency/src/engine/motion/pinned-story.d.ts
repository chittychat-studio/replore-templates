// Types for pinned-story.js (added by the Studio template).
type Target = string | Element | ArrayLike<Element> | null | undefined;
export function pinnedStory(target?: Target, options?: { onStep?: (index: number, section: Element) => void; onProgress?: (p: number, section: Element) => void; steps?: string; frames?: string }): () => void;
export function cleanup(): void;
export default pinnedStory;
