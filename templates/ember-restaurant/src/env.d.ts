/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** "worst" renders the worst-case stress-test content (see src/content/worst-case.ts). */
  readonly PUBLIC_SAMPLE_DATA?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
