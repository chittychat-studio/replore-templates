/* Type declarations for pinned-story.js (Aurora template). */
export interface PinnedStoryOptions {
  onStep?: (index: number, section: Element) => void;
  onProgress?: (progress: number, section: Element) => void;
  steps?: string;
  frames?: string;
}
export function pinnedStory(target?: string | Element | Iterable<Element>, options?: PinnedStoryOptions): () => void;
export function cleanup(): void;
export default pinnedStory;
