/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL serving `projects.json`. Defaults to the bundled `/data/`. */
  readonly VITE_PROJECTS_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
