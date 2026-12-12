export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  /** Primary link. */
  url: string;
  /**
   * Optional URL for the live status check, when `url` can't be probed from a
   * browser (e.g. it sends Cross-Origin-Resource-Policy). Defaults to `url`.
   */
  healthUrl?: string;
  category: string;
  github: string | null;
  demo: string;
  featured: boolean;
  /** Lower comes first. Optional; falls back to file order. */
  order?: number;
  /** Optional longer write-up shown on the detail page. */
  details?: string[];
}

export interface ProjectsResponse {
  projects: Project[];
}

export type ProjectHealth =
  | { state: 'online'; latencyMs: number; checkedAt: number }
  | { state: 'offline'; reason: 'timeout' | 'unreachable'; checkedAt: number };
