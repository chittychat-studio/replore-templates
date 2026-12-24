/* Type declarations for pinned-story.js, written for this template. */
export interface PinnedStoryOptions {
  onStep?: (index: number, section: Element) => void;
  onProgress?: (progress: number, section: Element) => void;
  steps?: string;
  frames?: string;
}
export function pinnedStory(target?: string | Element | ArrayLike<Element>, options?: PinnedStoryOptions): () => void;
export function cleanup(): void;
export default pinnedStory;
